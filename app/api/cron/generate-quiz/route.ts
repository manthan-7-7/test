import { NextRequest, NextResponse } from "next/server";
import { generateDailyQuiz } from "@/lib/quizGeneratorService";

export async function GET(request: NextRequest) {
  console.log("Starting daily quiz auto-generation task via Cron route...");

  // 1. Cron Security Validation
  const authHeader = request.headers.get("authorization");
  const cronSecret = process.env.CRON_SECRET;

  if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
    console.warn("Unauthorized attempt to trigger daily quiz generation.");
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // 2. Date Determination (IST time zone formatted to YYYY-MM-DD)
  const { searchParams } = new URL(request.url);
  const dateParam = searchParams.get("date");
  
  const todayStr = dateParam || new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());

  // 3. Delegate execution to the Quiz Generation Service
  const result = await generateDailyQuiz(todayStr);

  if (!result.success) {
    const statusCode = result.error === "ConfigurationError" ? 500 : 502;
    return NextResponse.json(
      { error: result.message, details: result.details || result.error },
      { status: statusCode }
    );
  }

  return NextResponse.json(result);
}
