"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function StudentQuizPage() {
  const router = useRouter();
  
  // User info
  const [user, setUser] = useState<any>(null);
  const [studentProfileId, setStudentProfileId] = useState<string | null>(null);
  
  // Quiz states
  const [quiz, setQuiz] = useState<any>(null);
  const [questions, setQuestions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Quiz progress states
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<{ [key: string]: string }>({}); // { questionId: 'a' | 'b' | 'c' | 'd' }
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [quizResult, setQuizResult] = useState<{
    score: number;
    total: number;
  } | null>(null);

  // Load user session
  useEffect(() => {
    const userStr = localStorage.getItem("user");
    if (!userStr) {
      router.push("/login");
      return;
    }
    try {
      const u = JSON.parse(userStr);
      if (u.role !== "student") {
        router.push("/login");
      } else {
        setUser(u);
      }
    } catch (e) {
      router.push("/login");
    }
  }, [router]);

  // Fetch quiz and questions
  useEffect(() => {
    if (!user?.email) return;
    if (user.role !== "student") return;

    const loadQuizAndQuestions = async () => {
      setLoading(true);
      setError(null);
      try {
        // 1. Get profile ID
        const { data: profile, error: pError } = await supabase
          .from("profiles")
          .select("id")
          .ilike("email", user.email)
          .maybeSingle();

        if (pError || !profile) {
          setError("Student profile not found. Please log in again.");
          setLoading(false);
          return;
        }

        const studentId = profile.id;
        setStudentProfileId(studentId);

        // 2. Get today's quiz (supports ?date=YYYY-MM-DD query parameter for easy testing)
        const dateParam = new URLSearchParams(window.location.search).get("date");
        const todayStr = dateParam || new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD
        const { data: todayQuiz, error: qError } = await supabase
          .from("daily_quizzes")
          .select("*")
          .eq("quiz_date", todayStr)
          .maybeSingle();

        if (qError) {
          setError("Failed to fetch today's quiz from the database.");
          setLoading(false);
          return;
        }

        if (!todayQuiz) {
          setQuiz(null);
          setLoading(false);
          return;
        }

        setQuiz(todayQuiz);

        // 3. Check if already attempted
        const { data: attempt, error: aError } = await supabase
          .from("student_quiz_attempts")
          .select("*")
          .eq("student_id", studentId)
          .eq("quiz_id", todayQuiz.id)
          .maybeSingle();

        if (attempt) {
          // Already attempted today's quiz
          setQuizResult({
            score: attempt.score,
            total: 0, // Will be populated by counting questions next
          });
        } else {
          setQuizResult(null);
        }

        // 4. Fetch questions
        const { data: qList, error: qsError } = await supabase
          .from("student_quiz_questions")
          .select("*")
          .eq("quiz_id", todayQuiz.id)
          .order("created_at", { ascending: true });

        if (qsError) {
          setError("Failed to load quiz questions.");
          setLoading(false);
          return;
        }

        setQuestions(qList || []);

        if (attempt && qList) {
          setQuizResult((prev) => prev ? { ...prev, total: qList.length } : null);
        }

      } catch (err) {
        console.error("Quiz load error:", err);
        setError("An unexpected error occurred while loading the quiz.");
      } finally {
        setLoading(false);
      }
    };

    loadQuizAndQuestions();
  }, [user]);

  // Handle Option Select
  const handleSelectOption = (questionId: string, optionKey: string) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: optionKey, // 'a', 'b', 'c', or 'd'
    }));
  };

  // Submission handler
  const handleSubmitQuiz = async () => {
    if (!studentProfileId || !quiz || questions.length === 0) return;
    
    // Ensure all questions are answered
    if (Object.keys(answers).length < questions.length) {
      alert("Please answer all questions before submitting.");
      return;
    }

    setIsSubmitting(true);
    try {
      // Calculate score
      let score = 0;
      questions.forEach((q) => {
        const studentAns = answers[q.id]?.toLowerCase(); // 'a', 'b', 'c', or 'd'
        const correctAns = q.correct_answer?.trim().toLowerCase();
        
        if (studentAns && correctAns) {
          // Case 1: Casing/letter check (e.g. correct_answer is 'a' or 'A')
          if (studentAns === correctAns) {
            score++;
          }
          // Case 2: Exact text value comparison (e.g. correct_answer is Option Text)
          else {
            const actualOptionVal = q[`option_${studentAns}`]?.trim().toLowerCase();
            if (actualOptionVal && actualOptionVal === correctAns) {
              score++;
            }
          }
        }
      });

      // Insert attempt record in Supabase
      const { error: submitError } = await supabase
        .from("student_quiz_attempts")
        .insert({
          student_id: studentProfileId,
          quiz_id: quiz.id,
          score: score,
          submitted_at: new Date().toISOString(),
        });

      if (submitError) {
        throw new Error(submitError.message);
      }

      setQuizResult({
        score,
        total: questions.length,
      });

    } catch (err: any) {
      console.error("Failed to submit quiz:", err);
      alert("Failed to submit quiz. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Navigations
  const handleNext = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  // Loading spinner
  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-6">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-primary"></div>
        <p className="text-sm font-bold text-on-surface-variant/80 tracking-wide">
          Syncing quiz engine...
        </p>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="max-w-xl mx-auto mt-12 p-8 bg-white border border-error/20 rounded-[2rem] shadow-xl text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-error/10 flex items-center justify-center mx-auto text-error">
          <span className="material-symbols-outlined text-[32px]">warning</span>
        </div>
        <div className="space-y-2">
          <h2 className="text-xl font-bold text-on-surface">Initialization Error</h2>
          <p className="text-sm text-on-surface-variant font-medium leading-relaxed">
            {error}
          </p>
        </div>
        <button
          onClick={() => router.push("/student/dashboard")}
          className="bg-primary hover:bg-primary/95 text-on-primary px-8 py-3.5 rounded-xl font-bold transition-all text-xs shadow-md shadow-primary/10 cursor-pointer"
        >
          Return to Dashboard
        </button>
      </div>
    );
  }

  // No Quiz Scheduled
  if (!quiz) {
    return (
      <div className="max-w-xl mx-auto mt-12 p-10 bg-white border border-outline-variant/20 rounded-[2.5rem] shadow-xl text-center space-y-6">
        <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto text-primary border border-primary/20">
          <span className="material-symbols-outlined text-[40px]">upcoming</span>
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-extrabold text-on-surface font-headline">No Quiz Today</h2>
          <p className="text-sm text-on-surface-variant font-semibold leading-relaxed max-w-sm mx-auto">
            Today's brain training is complete or there's no quiz scheduled. Refresh your calendar later or continue studying your courses.
          </p>
        </div>
        <button
          onClick={() => router.push("/student/dashboard")}
          className="bg-primary hover:bg-primary/95 text-on-primary px-8 py-3.5 rounded-xl font-bold transition-all text-xs shadow-md shadow-primary/10 cursor-pointer"
        >
          Go to Dashboard
        </button>
      </div>
    );
  }

  // Quiz Results / Already Completed State
  if (quizResult) {
    const isPerfect = quizResult.score === quizResult.total && quizResult.total > 0;
    return (
      <div className="max-w-2xl mx-auto mt-8 p-10 sm:p-12 bg-white border border-outline-variant/20 rounded-[3rem] shadow-xl text-center relative overflow-hidden">
        {/* Glow backdrop */}
        <div className="absolute top-[-10%] right-[-10%] w-[30vw] h-[30vw] rounded-full bg-primary/5 blur-[80px] pointer-events-none" />
        
        <div className="relative z-10 space-y-8">
          <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto border-2 border-primary/20 shadow-md">
            {isPerfect ? (
              <span className="material-symbols-outlined text-[48px] text-amber-500" style={{ fontVariationSettings: "'FILL' 1" }}>
                emoji_events
              </span>
            ) : (
              <span className="material-symbols-outlined text-[48px] text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
                task_alt
              </span>
            )}
          </div>

          <div className="space-y-3">
            <h2 className="text-3xl font-extrabold text-on-surface font-headline leading-tight">
              {isPerfect ? "Incredible Job! Perfect Score" : "Quiz Completed!"}
            </h2>
            <p className="text-sm text-on-surface-variant font-semibold max-w-md mx-auto leading-relaxed">
              {isPerfect
                ? "You've successfully solved every question in today's booster. Your brain muscles are fully charged!"
                : "You have completed today's brain training. Consistency builds mastery. Keep it up!"}
            </p>
          </div>

          {/* Score Box */}
          <div className="bg-surface-container-low rounded-[2rem] p-6 max-w-xs mx-auto border border-outline-variant/30 shadow-inner">
            <p className="text-[10px] font-extrabold text-on-surface-variant uppercase tracking-widest">
              Performance Review
            </p>
            <p className="text-[44px] font-extrabold text-primary font-headline mt-1">
              {quizResult.score} <span className="text-on-surface-variant font-medium text-2xl">/ {quizResult.total || "N/A"}</span>
            </p>
            {quizResult.total > 0 && (
              <p className="text-[11px] font-bold text-emerald-600 mt-1 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100 w-fit mx-auto">
                Accuracy: {Math.round((quizResult.score / quizResult.total) * 100)}%
              </p>
            )}
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => router.push("/student/dashboard")}
              className="bg-primary hover:bg-primary/95 text-on-primary px-10 py-4.5 rounded-2xl font-bold transition-all text-sm shadow-xl shadow-primary/10 squishy-button"
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Quiz Stepper / MCQ View
  const currentQuestion = questions[currentStep];
  const answeredCount = Object.keys(answers).length;
  const progressPercent = questions.length > 0 ? (answeredCount / questions.length) * 100 : 0;

  return (
    <div className="max-w-3xl mx-auto mt-4 space-y-8">
      {/* Header and Progress Indicator */}
      <div className="bg-white rounded-[2rem] p-8 border border-outline-variant/20 shadow-md space-y-6 relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[10px] font-extrabold text-primary uppercase tracking-widest bg-primary/10 px-3 py-1 rounded-full border border-primary/25">
              Booster Assessment
            </span>
            <h2 className="text-2xl font-extrabold text-on-surface font-headline leading-tight mt-2">
              {quiz.title}
            </h2>
          </div>
          <div className="text-right sm:text-right shrink-0">
            <span className="text-xs font-bold text-primary bg-primary/5 border border-primary/10 rounded-xl px-4 py-2">
              Question {currentStep + 1} of {questions.length}
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between items-center text-xs font-bold">
            <span className="text-on-surface-variant">Quiz Progress</span>
            <span className="text-primary">{Math.round(progressPercent)}% Answered</span>
          </div>
          <div className="h-3 w-full bg-surface-container rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-primary to-primary-container rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Current Question and Options */}
      {currentQuestion && (
        <div className="bg-white rounded-[2.5rem] p-8 sm:p-10 border border-outline-variant/20 shadow-lg space-y-8">
          {/* Question Text */}
          <div className="space-y-2">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">
              Category: {currentQuestion.category || "General"}
            </span>
            <h3 className="font-headline text-[18px] sm:text-[20px] font-bold text-on-surface leading-relaxed">
              {currentQuestion.question}
            </h3>
          </div>

          {/* Options Grid */}
          <div className="grid grid-cols-1 gap-4">
            {["a", "b", "c", "d"].map((key) => {
              const optionText = currentQuestion[`option_${key}`];
              if (!optionText) return null;

              const isSelected = answers[currentQuestion.id] === key;

              return (
                <div
                  key={key}
                  onClick={() => handleSelectOption(currentQuestion.id, key)}
                  className={`group p-5 rounded-2xl border transition-all duration-200 cursor-pointer flex items-center gap-4 relative
                    ${
                      isSelected
                        ? "border-primary bg-primary/[0.02] shadow-md"
                        : "border-outline-variant/50 bg-white hover:border-primary/50 hover:bg-slate-50/30"
                    }
                  `}
                >
                  {/* Selector Badge */}
                  <div
                    className={`w-8 h-8 rounded-xl font-bold text-xs uppercase flex items-center justify-center shrink-0 border transition-all duration-200
                      ${
                        isSelected
                          ? "bg-primary text-on-primary border-primary shadow-sm"
                          : "bg-surface-container-low text-on-surface-variant border-outline hover:border-primary/30"
                      }
                    `}
                  >
                    {key}
                  </div>

                  {/* Option Text */}
                  <span className={`text-sm font-semibold leading-relaxed transition-colors flex-1
                    ${isSelected ? "text-primary" : "text-on-surface"}
                  `}>
                    {optionText}
                  </span>

                  {/* Radio tick indicator */}
                  {isSelected && (
                    <span className="material-symbols-outlined text-primary text-[22px] shrink-0 animate-scale-up">
                      check_circle
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Stepper Navigation Actions */}
      <div className="flex items-center justify-between gap-4">
        <button
          onClick={handlePrev}
          disabled={currentStep === 0}
          className={`px-6 py-4.5 rounded-2xl font-bold flex items-center gap-2 border transition-all text-xs uppercase tracking-wider
            ${
              currentStep === 0
                ? "bg-slate-50 text-slate-300 border-slate-100 cursor-not-allowed opacity-50"
                : "bg-white text-on-surface border-outline-variant hover:bg-slate-50 shadow-sm cursor-pointer"
            }
          `}
        >
          <span className="material-symbols-outlined text-[16px]">arrow_back</span>
          <span>Previous</span>
        </button>

        {currentStep === questions.length - 1 ? (
          <button
            onClick={handleSubmitQuiz}
            disabled={isSubmitting || Object.keys(answers).length < questions.length}
            className={`px-8 py-4.5 rounded-2xl font-bold flex items-center gap-2.5 shadow-xl transition-all text-xs uppercase tracking-wider
              ${
                Object.keys(answers).length < questions.length
                  ? "bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed opacity-70"
                  : isSubmitting
                  ? "bg-primary/80 text-on-primary cursor-wait"
                  : "bg-primary hover:bg-primary/95 text-on-primary shadow-primary/20 squishy-button cursor-pointer"
              }
            `}
          >
            <span>{isSubmitting ? "Submitting..." : "Submit Quiz"}</span>
            <span className="material-symbols-outlined text-[18px]">send</span>
          </button>
        ) : (
          <button
            onClick={handleNext}
            className="bg-primary hover:bg-primary/95 text-on-primary px-8 py-4.5 rounded-2xl font-bold flex items-center gap-2.5 shadow-xl shadow-primary/20 squishy-button transition-all text-xs uppercase tracking-wider cursor-pointer"
          >
            <span>Next</span>
            <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          </button>
        )}
      </div>
    </div>
  );
}
