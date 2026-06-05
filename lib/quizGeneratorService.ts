import { supabase } from "./supabase";

export interface MCQQuestion {
  question: string;
  option_a: string;
  option_b: string;
  option_c: string;
  option_d: string;
  correct_answer: string;
  category: string;
}

export interface QuizGenerationResult {
  success: boolean;
  message: string;
  quiz?: {
    id: string;
    title: string;
    quiz_date: string;
  };
  questionsCount?: number;
  questions?: MCQQuestion[];
  skipped?: boolean;
  error?: string;
  details?: string;
}

/**
 * Service to manage automatic daily quiz generation using the Gemini API and Supabase database.
 */
export async function generateDailyQuiz(targetDate: string): Promise<QuizGenerationResult> {
  console.log(`[QuizGeneratorService] Starting generation workflow for date: ${targetDate}`);

  try {
    // 1. Deduplication: Check if quiz already exists for targetDate
    const { data: existingQuiz, error: fetchError } = await supabase
      .from("daily_quizzes")
      .select("id, title, quiz_date")
      .eq("quiz_date", targetDate)
      .maybeSingle();

    if (fetchError) {
      console.error("[QuizGeneratorService] Database check error:", fetchError);
      return {
        success: false,
        message: "Failed to perform database deduplication check",
        error: fetchError.message,
      };
    }

    if (existingQuiz) {
      console.log(`[QuizGeneratorService] Quiz already exists for date ${targetDate} (ID: ${existingQuiz.id}). Skipping.`);
      return {
        success: true,
        message: `Quiz already exists for date ${targetDate}`,
        quiz: {
          id: existingQuiz.id,
          title: existingQuiz.title,
          quiz_date: existingQuiz.quiz_date,
        },
        skipped: true,
      };
    }

    // 2. Environment Validation: Check Gemini API Key
    const geminiApiKey = process.env.GEMINI_API_KEY;
    if (!geminiApiKey) {
      const errorMsg = "GEMINI_API_KEY environment variable is not configured.";
      console.error(`[QuizGeneratorService] ${errorMsg}`);
      return {
        success: false,
        message: errorMsg,
        error: "ConfigurationError",
      };
    }

    // 3. Request MCQs from Gemini API
    const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${geminiApiKey}`;
    console.log("[QuizGeneratorService] Dispatching generation request to Gemini API...");

    const response = await fetch(geminiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: "Generate exactly 10 multiple-choice questions for today's student daily booster quiz. Requirements:\n" +
                  "1. Exactly 5 General Knowledge questions and exactly 5 Mixed Academic questions from Mathematics, Science, English, Social Studies, and Computer Science.\n" +
                  "2. Each question must have exactly 4 choices (option_a, option_b, option_c, option_d) and a correct_answer specifying exactly 'a', 'b', 'c', or 'd'.\n" +
                  "3. Each question must have a category (e.g. 'Science', 'Mathematics', 'General Knowledge').\n" +
                  "Difficulty level: Easy to Medium (suitable for K-12 students).\n" +
                  "Return a JSON object containing a 'questions' array with exactly 10 question objects matching this schema:\n" +
                  "{\n" +
                  "  \"questions\": [\n    {\n      \"question\": \"string\",\n      \"option_a\": \"string\",\n      \"option_b\": \"string\",\n      \"option_c\": \"string\",\n      \"option_d\": \"string\",\n      \"correct_answer\": \"a\" | \"b\" | \"c\" | \"d\",\n      \"category\": \"string\"\n    }\n  ]\n}"
              }
            ]
          }
        ],
        generationConfig: {
          responseMimeType: "application/json"
        }
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`[QuizGeneratorService] Gemini API HTTP failure (${response.status}):`, errorText);
      return {
        success: false,
        message: "Gemini API failed to generate content.",
        error: `HTTP_${response.status}`,
        details: errorText,
      };
    }

    const geminiData = await response.json();
    const textContent = geminiData.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!textContent) {
      console.error("[QuizGeneratorService] Empty text returned in Gemini payload:", geminiData);
      return {
        success: false,
        message: "Gemini API returned an empty response candidate.",
        error: "EmptyResponseError",
      };
    }

    // 4. Parse & Validate structured JSON
    const parsedQuiz = JSON.parse(textContent);
    const questionsList = parsedQuiz.questions;
    if (!Array.isArray(questionsList) || questionsList.length !== 10) {
      console.error("[QuizGeneratorService] Questions array count is not 10:", questionsList?.length);
      return {
        success: false,
        message: "Generated quiz does not contain exactly 10 questions.",
        error: "ValidationError",
      };
    }

    // 5. Store Daily Quiz Header
    const { data: newQuiz, error: insertQuizError } = await supabase
      .from("daily_quizzes")
      .insert({
        quiz_date: targetDate,
        title: "Daily Brain Boost",
      })
      .select()
      .single();

    if (insertQuizError || !newQuiz) {
      console.error("[QuizGeneratorService] Database insert error (daily_quizzes):", insertQuizError);
      return {
        success: false,
        message: "Failed to write daily quiz header to database.",
        error: insertQuizError?.message,
      };
    }

    console.log(`[QuizGeneratorService] Inserted daily quiz header with ID: ${newQuiz.id}`);

    // 6. Format and Store Quiz Questions
    const formattedQuestions = questionsList.map((q: any) => ({
      quiz_id: newQuiz.id,
      question: q.question,
      option_a: q.option_a,
      option_b: q.option_b,
      option_c: q.option_c,
      option_d: q.option_d,
      correct_answer: q.correct_answer,
      category: q.category || "General",
    }));

    const { data: insertedQuestions, error: insertQuestionsError } = await supabase
      .from("student_quiz_questions")
      .insert(formattedQuestions)
      .select();

    if (insertQuestionsError) {
      console.error("[QuizGeneratorService] Database error on questions insert (rolling back quiz header):", insertQuestionsError);
      
      // Rollback header to avoid orphaned records in daily_quizzes
      await supabase.from("daily_quizzes").delete().eq("id", newQuiz.id);
      
      return {
        success: false,
        message: "Failed to write quiz questions to database. Header rolled back.",
        error: insertQuestionsError.message,
      };
    }

    console.log(`[QuizGeneratorService] Successfully saved ${insertedQuestions.length} questions for daily quiz ID: ${newQuiz.id}`);

    return {
      success: true,
      message: `Quiz generated successfully for date ${targetDate}`,
      quiz: {
        id: newQuiz.id,
        title: newQuiz.title,
        quiz_date: newQuiz.quiz_date,
      },
      questionsCount: insertedQuestions.length,
      questions: formattedQuestions,
    };

  } catch (err: any) {
    console.error("[QuizGeneratorService] Unhandled critical failure during execution:", err);
    return {
      success: false,
      message: "An internal server error occurred in the quiz generator service.",
      error: err.name || "InternalError",
      details: err.message,
    };
  }
}
