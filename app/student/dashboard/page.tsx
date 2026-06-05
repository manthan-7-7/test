"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import StudentGamificationSection from "@/components/StudentGamificationSection";
import { supabase } from "@/lib/supabase";

export default function StudentDashboard() {
  const router = useRouter();
  
  // Timer countdown hook
  const [timeLeft, setTimeLeft] = useState(42 * 60 + 15);
  const [liveClass, setLiveClass] = useState<any>(null);

  // Daily Quiz state
  const [user, setUser] = useState<any>(null);
  const [studentProfileId, setStudentProfileId] = useState<string | null>(null);
  const [todayQuiz, setTodayQuiz] = useState<any>(null);
  const [questionsCount, setQuestionsCount] = useState<number>(0);
  const [attempt, setAttempt] = useState<any>(null);
  const [loadingQuiz, setLoadingQuiz] = useState<boolean>(true);

  useEffect(() => {
    const userStr = localStorage.getItem("user");
    if (userStr) {
      try {
        setUser(JSON.parse(userStr));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  useEffect(() => {
    if (!user?.email) return;
    if (user.role !== "student") return;

    const loadQuizData = async () => {
      setLoadingQuiz(true);
      try {
        // 1. Get profile ID
        const { data: profile, error: pError } = await supabase
          .from("profiles")
          .select("id")
          .ilike("email", user.email)
          .maybeSingle();

        if (pError || !profile) {
          console.warn("Profile not found for", user.email);
          setLoadingQuiz(false);
          return;
        }

        const studentId = profile.id;
        setStudentProfileId(studentId);

        // 2. Get today's quiz (supports ?date=YYYY-MM-DD query parameter for easy testing)
        const dateParam = new URLSearchParams(window.location.search).get("date");
        const todayStr = dateParam || new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD
        const { data: quiz, error: qError } = await supabase
          .from("daily_quizzes")
          .select("*")
          .eq("quiz_date", todayStr)
          .maybeSingle();

        if (qError || !quiz) {
          setTodayQuiz(null);
          setAttempt(null);
          setLoadingQuiz(false);
          return;
        }

        setTodayQuiz(quiz);

        // 3. Get questions count
        const { count, error: countError } = await supabase
          .from("student_quiz_questions")
          .select("*", { count: "exact", head: true })
          .eq("quiz_id", quiz.id);

        setQuestionsCount(count || 0);

        // 4. Get attempts
        const { data: attemptData, error: aError } = await supabase
          .from("student_quiz_attempts")
          .select("*")
          .eq("student_id", studentId)
          .eq("quiz_id", quiz.id)
          .maybeSingle();

        setAttempt(attemptData || null);
      } catch (err) {
        console.error("Failed to load quiz data:", err);
      } finally {
        setLoadingQuiz(false);
      }
    };

    loadQuizData();
  }, [user]);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const loadLiveClass = () => {
      const stored = localStorage.getItem("scheduledClasses");
      if (stored) {
        const classesList = JSON.parse(stored);
        const userClasses = classesList.filter((cls: any) => cls.isUserScheduled);
        if (userClasses.length > 0) {
          setLiveClass(userClasses[0]);
        } else {
          setLiveClass(null);
        }
      } else {
        setLiveClass(null);
      }
    };

    loadLiveClass();

    // Sync when storage is updated in another tab/window
    const handleStorage = (e: StorageEvent) => {
      if (e.key === "scheduledClasses") {
        const classesList = JSON.parse(e.newValue || "[]");
        const userClasses = classesList.filter((cls: any) => cls.isUserScheduled);
        if (userClasses.length > 0) {
          setLiveClass(userClasses[0]);
        } else {
          setLiveClass(null);
        }
      }
    };
    window.addEventListener("storage", handleStorage);

    // Sync when route shifts inside the same SPA session
    const interval = setInterval(() => {
      const stored = localStorage.getItem("scheduledClasses");
      if (stored) {
        const classesList = JSON.parse(stored);
        const userClasses = classesList.filter((cls: any) => cls.isUserScheduled);
        if (userClasses.length > 0) {
          setLiveClass(userClasses[0]);
        } else {
          setLiveClass(null);
        }
      }
    }, 1500);

    return () => {
      window.removeEventListener("storage", handleStorage);
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    const scrollToGamification = () => {
      if (window.location.hash !== "#gamification") {
        return;
      }

      window.requestAnimationFrame(() => {
        document.getElementById("gamification")?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      });
    };

    scrollToGamification();
    window.addEventListener("hashchange", scrollToGamification);

    return () => window.removeEventListener("hashchange", scrollToGamification);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const openGamificationHub = () => {
    window.history.replaceState(null, "", "/student/dashboard#gamification");
    document.getElementById("gamification")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div className="space-y-12">
      {/* Hero Grid */}
      <div className="grid grid-cols-12 gap-8">
        {/* Live Now Class Card */}
        <div className="col-span-12 xl:col-span-8">
          {liveClass ? (
            <div className="active-light-card rounded-[2.5rem] overflow-hidden relative min-h-[420px] flex flex-col group bg-white border border-outline-variant/30 shadow-xl shadow-primary/5">
              <div className="absolute inset-0 z-0">
                <img
                  alt="Live Classroom Backdrop"
                  className="w-full h-full object-cover opacity-10 transition-transform duration-1000 group-hover:scale-110"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD56O_KppdmRO3lzksB6a8snIdUUJt3EMqSzXZClnCiARFvG8VgPhSRUWZfZlvJHI9kjk4qF_5FVGLm8ACijbhGmmupT-YwXNzpzXVsAFfpGxIV-b7wbYJBOuEWK1-ur2A5fsfpwmyVdAKMFxy7lzRpCaJWHGNShVEskhLhHIUsggDXXh-q-yn8w3cLciv7IhA_p1N0JbhcWc4tedFDvMKBqoGVsgIyg6ysDxK8pwEstQmT0A2CeQsfK6WKwVOcVcpDEieDBhAxD1k"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white via-white/70 to-transparent"></div>
              </div>
              <div className="relative z-10 p-8 sm:p-12 flex flex-col h-full justify-between flex-1">
                <div>
                  <div className="flex flex-wrap items-center gap-4 mb-6">
                    <span className="px-5 py-2 rounded-full bg-error/10 text-error text-[12px] font-bold flex items-center gap-2 animate-pulse tracking-wide shrink-0">
                      <span className="w-2 h-2 bg-error rounded-full"></span>
                      LIVE NOW
                    </span>
                    <span className="text-on-surface-variant font-semibold text-sm">
                      • {liveClass.attendingCount >= 1000 ? `${(liveClass.attendingCount / 1000).toFixed(1)}k` : liveClass.attendingCount} Students watching
                    </span>
                  </div>
                  <h2 className="font-headline text-[32px] sm:text-[40px] text-on-surface mb-6 leading-tight max-w-2xl font-extrabold leading-tight">
                    {liveClass.title}
                  </h2>
                  <p className="text-on-surface-variant max-w-xl text-sm sm:text-base opacity-80 leading-relaxed font-semibold">
                    Cohort: {liveClass.cohort} • Max Limit: {liveClass.maxAttendance || 60} scholars. Accelerate your academic curriculum milestone.
                  </p>
                </div>
                
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mt-12 pt-6 border-t border-slate-100">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full border-2 border-primary/10 overflow-hidden shadow-md shrink-0">
                      <img
                        alt={liveClass.instructor}
                        className="w-full h-full object-cover"
                        src={liveClass.instructorAvatar}
                      />
                    </div>
                    <div>
                      <p className="text-on-surface-variant text-[10px] font-bold uppercase tracking-widest opacity-60">
                        Instructor
                      </p>
                      <p className="font-headline text-sm font-bold text-on-surface mt-0.5">
                        {liveClass.instructor}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-6 justify-between sm:justify-end">
                    <div className="text-right">
                      <p className="text-on-surface-variant text-[10px] font-bold uppercase tracking-widest opacity-60">
                        Session Ends In
                      </p>
                      <p className="font-headline text-primary font-mono text-[28px] sm:text-[32px] font-bold">
                        {formatTime(timeLeft)}
                      </p>
                    </div>
                    <button
                      onClick={() => router.push("/student/live-classes")}
                      className="bg-primary hover:bg-primary/95 text-on-primary px-8 py-4.5 rounded-2xl font-bold flex items-center gap-3 shadow-xl shadow-primary/20 squishy-button transition-all text-sm shrink-0"
                    >
                      <span>Join Class</span>
                      <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-[2.5rem] overflow-hidden relative min-h-[420px] flex flex-col group bg-white border border-outline-variant/30 shadow-md p-10 sm:p-12 justify-between bg-gradient-to-br from-white to-slate-50/10 h-full">
              <div className="absolute inset-0 z-0 opacity-5">
                <img
                  alt="Pattern Backdrop"
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD56O_KppdmRO3lzksB6a8snIdUUJt3EMqSzXZClnCiARFvG8VgPhSRUWZfZlvJHI9kjk4qF_5FVGLm8ACijbhGmmupT-YwXNzpzXVsAFfpGxIV-b7wbYJBOuEWK1-ur2A5fsfpwmyVdAKMFxy7lzRpCaJWHGNShVEskhLhHIUsggDXXh-q-yn8w3cLciv7IhA_p1N0JbhcWc4tedFDvMKBqoGVsgIyg6ysDxK8pwEstQmT0A2CeQsfK6WKwVOcVcpDEieDBhAxD1k"
                />
              </div>
              <div className="relative z-10 flex flex-col justify-between h-full flex-1">
                <div>
                  <div className="flex items-center gap-2 px-4 py-1.5 bg-primary/10 border border-primary/20 rounded-full text-primary text-[11px] font-extrabold uppercase tracking-wider shrink-0 self-start w-fit mb-6">
                    <span className="material-symbols-outlined text-[14px]">notifications_active</span>
                    <span>Classroom Update</span>
                  </div>
                  <h2 className="font-headline text-[32px] sm:text-[38px] text-on-surface mb-4 leading-tight max-w-2xl font-extrabold">
                    All caught up! No active live classes right now
                  </h2>
                  <p className="text-on-surface-variant max-w-xl text-sm sm:text-base opacity-80 leading-relaxed font-semibold">
                    Your teacher hasn't scheduled any live sessions at the moment. Keep working on your modules in the active learning path to boost your weekly VedaXP!
                  </p>
                </div>
                
                <div className="flex flex-col sm:flex-row sm:items-center justify-end gap-6 mt-12 pt-6 border-t border-slate-100">
                  <button
                    onClick={() => router.push("/student/courses")}
                    className="bg-primary hover:bg-primary/95 text-on-primary px-8 py-4 rounded-2xl font-bold flex items-center gap-3 shadow-xl shadow-primary/20 squishy-button transition-all text-xs self-start sm:self-auto shrink-0"
                  >
                    <span>Explore Courses</span>
                    <span className="material-symbols-outlined text-[16px]">menu_book</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* VedaXP Progress Card */}
        <div className="col-span-12 xl:col-span-4">
          <div className="light-card rounded-[2.5rem] p-8 sm:p-10 h-full flex flex-col justify-between bg-white border border-outline-variant/20 shadow-lg shadow-slate-100/50">
            <div className="flex items-center justify-between mb-8">
              <h3 className="font-headline text-[18px] font-bold text-on-surface">VedaXP Mastery</h3>
              <span className="px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-[11px] font-extrabold uppercase tracking-wide">
                +450 Today
              </span>
            </div>
            
            <div className="relative w-48 h-48 mx-auto my-6 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  className="text-surface-container"
                  cx="96"
                  cy="96"
                  fill="transparent"
                  r="82"
                  stroke="currentColor"
                  strokeWidth="10"
                ></circle>
                <circle
                  className="text-primary"
                  cx="96"
                  cy="96"
                  fill="transparent"
                  r="82"
                  stroke="currentColor"
                  strokeDasharray="515"
                  strokeDashoffset="128"
                  strokeLinecap="round"
                  strokeWidth="10"
                ></circle>
              </svg>
              <div className="absolute flex flex-col items-center justify-center">
                <span className="font-headline text-[38px] text-on-surface font-extrabold leading-none">
                  75%
                </span>
                <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mt-1.5">
                  TO LVL 43
                </span>
              </div>
            </div>
            
            <div className="mt-8 space-y-3">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-on-surface-variant">Weekly Goal</span>
                <span className="text-primary">12,400 / 15,000 VedaXP</span>
              </div>
              <div className="h-2.5 w-full bg-surface-container rounded-full overflow-hidden">
                <div className="h-full bg-primary rounded-full w-[82%]"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Attendance & Secondary Metrics */}
      <div className="grid grid-cols-12 gap-8">
        {/* Attendance Widget */}
        <div className="col-span-12 md:col-span-6">
          <div className="light-card rounded-[2.5rem] p-8 bg-white flex items-center gap-8 border border-outline-variant/20 shadow-md">
            <div className="relative w-28 h-28 shrink-0">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  className="text-surface-container"
                  cx="56"
                  cy="56"
                  fill="transparent"
                  r="46"
                  stroke="currentColor"
                  strokeWidth="8"
                ></circle>
                <circle
                  className="text-secondary"
                  cx="56"
                  cy="56"
                  fill="transparent"
                  r="46"
                  stroke="currentColor"
                  strokeDasharray="290"
                  strokeDashoffset="20"
                  strokeLinecap="round"
                  strokeWidth="8"
                ></circle>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-headline text-on-surface text-[20px] font-bold">93%</span>
              </div>
            </div>
            <div className="flex-1 space-y-4">
              <div>
                <h3 className="font-headline text-sm font-bold text-on-surface">Attendance</h3>
                <p className="text-on-surface-variant text-[12px] font-medium opacity-65">
                  180 Total Academic Days
                </p>
              </div>
              <div className="flex gap-6">
                <div className="flex flex-col">
                  <span className="text-[10px] font-extrabold text-primary uppercase tracking-wider">
                    Present
                  </span>
                  <span className="font-bold text-lg text-on-surface mt-0.5">168</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-extrabold text-error/60 uppercase tracking-wider">
                    Absent
                  </span>
                  <span className="font-bold text-lg text-on-surface mt-0.5">12</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Streak Badge */}
        <div className="col-span-12 md:col-span-6">
          <div className="light-card rounded-[2.5rem] p-8 flex items-center gap-6 bg-secondary/[0.02] border border-secondary/15 shadow-md">
            <div className="w-16 h-16 rounded-2.5xl bg-secondary/10 flex items-center justify-center shrink-0">
              <span
                className="material-symbols-outlined text-secondary text-[40px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                local_fire_department
              </span>
            </div>
            <div className="space-y-1">
              <h4 className="font-headline text-[18px] font-extrabold text-on-surface">Elite Streak</h4>
              <p className="text-on-surface-variant text-[13px] leading-relaxed font-medium">
                14 Days of Consistent Academic Growth
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Daily Brain Boost Section */}
      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-12">
          <div className="light-card rounded-[2.5rem] p-8 sm:p-10 border border-outline-variant/20 bg-white shadow-lg relative overflow-hidden transition-all duration-300">
            {/* Background design elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-bl-[200px] pointer-events-none z-0"></div>
            
            <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="flex items-start sm:items-center gap-6 flex-1">
                {/* Icon Container */}
                <div className="w-16 h-16 rounded-2.5xl bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20 shadow-inner">
                  <span className="material-symbols-outlined text-primary text-[36px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                    psychology
                  </span>
                </div>
                
                {/* Details */}
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-[10px] font-extrabold text-primary uppercase tracking-widest bg-primary/10 px-3 py-1 rounded-full border border-primary/25">
                      Daily Brain Boost
                    </span>
                    {attempt ? (
                      <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-100 text-[10px] font-extrabold uppercase flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                        Completed
                      </span>
                    ) : (
                      <span className="px-3 py-1 rounded-full bg-slate-50 text-slate-500 border border-slate-100 text-[10px] font-extrabold uppercase flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-pulse"></span>
                        Not Attempted
                      </span>
                    )}
                  </div>
                  
                  {loadingQuiz ? (
                    <div className="h-6 w-48 bg-slate-100 animate-pulse rounded"></div>
                  ) : todayQuiz ? (
                    <h3 className="font-headline text-[22px] sm:text-[24px] font-extrabold text-on-surface leading-tight">
                      {todayQuiz.title}
                    </h3>
                  ) : (
                    <h3 className="font-headline text-[22px] sm:text-[24px] font-extrabold text-on-surface/50 leading-tight">
                      No quiz scheduled for today
                    </h3>
                  )}

                  {/* Metadata */}
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-bold text-on-surface-variant/80">
                    {loadingQuiz ? (
                      <div className="h-4 w-32 bg-slate-100 animate-pulse rounded"></div>
                    ) : todayQuiz ? (
                      <>
                        <div className="flex items-center gap-1.5">
                          <span className="material-symbols-outlined text-[18px] text-on-surface-variant/60">calendar_today</span>
                          <span>
                            {new Date(todayQuiz.quiz_date + "T00:00:00").toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            })}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="material-symbols-outlined text-[18px] text-on-surface-variant/60">quiz</span>
                          <span>{questionsCount} Questions</span>
                        </div>
                        {attempt && (
                          <div className="flex items-center gap-1.5 text-emerald-600 bg-emerald-50/50 px-2 py-0.5 rounded-lg border border-emerald-100">
                            <span className="material-symbols-outlined text-[18px] text-emerald-600">emoji_events</span>
                            <span>Score: {attempt.score} / {questionsCount}</span>
                          </div>
                        )}
                      </>
                    ) : (
                      <div className="text-on-surface-variant font-medium text-xs">
                        Check back tomorrow for the next challenge!
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="w-full md:w-auto shrink-0 mt-4 md:mt-0">
                {loadingQuiz ? (
                  <div className="h-12 w-32 bg-slate-100 animate-pulse rounded-2xl"></div>
                ) : todayQuiz ? (
                  attempt ? (
                    <button
                      disabled
                      className="w-full md:w-auto bg-slate-100 text-slate-400 border border-slate-200 px-8 py-4 rounded-2xl font-bold flex items-center justify-center gap-3 text-sm cursor-not-allowed opacity-80"
                    >
                      <span>Quiz Completed</span>
                      <span className="material-symbols-outlined text-[18px]">check_circle</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        const dateParam = new URLSearchParams(window.location.search).get("date");
                        router.push(dateParam ? `/student/quiz?date=${dateParam}` : "/student/quiz");
                      }}
                      className="w-full md:w-auto bg-primary hover:bg-primary/95 text-on-primary px-8 py-4.5 rounded-2xl font-bold flex items-center justify-center gap-3 shadow-xl shadow-primary/20 squishy-button transition-all text-sm"
                    >
                      <span>Start Quiz</span>
                      <span className="material-symbols-outlined text-[18px]">play_arrow</span>
                    </button>
                  )
                ) : (
                  <button
                    disabled
                    className="w-full md:w-auto bg-slate-50 text-slate-400 border border-slate-150 px-8 py-4 rounded-2xl font-bold flex items-center justify-center gap-3 text-sm cursor-not-allowed opacity-50"
                  >
                    <span>Unavailable</span>
                    <span className="material-symbols-outlined text-[18px]">lock</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bento Grid Bottom */}
      <div className="grid grid-cols-12 gap-8">
        {/* Leaderboard standings */}
        <div className="col-span-12">
          <div className="light-card rounded-[2.5rem] p-8 sm:p-10 border border-outline-variant/20 bg-white shadow-lg">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
              <h3 className="font-headline text-[20px] font-bold flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary text-[24px]">
                  emoji_events
                </span>
                <span>Leaderboard Standings</span>
              </h3>
              <button
                onClick={openGamificationHub}
                className="text-primary font-bold text-xs hover:underline px-4 py-2 bg-primary/5 rounded-full transition-colors self-start"
              >
                Open Rewards Hub
              </button>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
              {/* Leader Rank 1 */}
              <div className="p-6 rounded-[2rem] bg-surface-container-low border border-outline-variant/10 flex flex-col items-center text-center transition-all hover:bg-white hover:shadow-xl hover:shadow-black/5">
                <div className="relative mb-4">
                  <img
                    alt="Sarah Jenkins"
                    className="w-16 h-16 rounded-full border-2 border-white shadow-md object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuB8DJlHeerwgGZgYo5e3DpBYn1_AippqLGx8Bn1RJrqQo1Un5aUlAPNNlEyitq3W90aCkWwyqTWJ2I0Pau3_l4XUuOeYCb6mEb4XQONOTtYL6eSPhQF3aVrq3kfnTiEdikSDIG-g_Ru-9vyaY9CziS2x0UNGsBD7mPjZWcvt3HS6qK87Ie7lbsQ0rxDONgoAIPiM19WzEYovYHBFOYAnC100jLpkAJhgoaSfoGdq19vUjN1y1BtxPJD_OjV8mP7qne2bQ3fnUQILPs"
                  />
                  <span className="absolute -bottom-1 -right-1 bg-on-surface text-white w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold border-2 border-white">
                    1
                  </span>
                </div>
                <p className="font-bold text-on-surface text-sm">Sarah J.</p>
                <p className="text-secondary font-mono font-bold text-xs mt-0.5">42.8k VedaXP</p>
              </div>
 
              {/* Leader Rank 2 - Current User */}
              <div className="p-6 rounded-[2rem] bg-primary/[0.02] border-2 border-primary/20 flex flex-col items-center text-center shadow-lg relative z-10">
                <div className="relative mb-4">
                  <img
                    alt="You"
                    className="w-16 h-16 rounded-full border-2 border-white shadow-md object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCFUVGgRHW2B3rVh4yhCRg3KXJ6XPcuGG74-VylJmBE-7uJuWzoELIZOGp9rQcyicfTnonSDB3SqWhEe-RwwY3NCU2xnCIKNq_TwEfetUssaEpouKpbaH2r_NFYug6PJyY2932r9-NJD6l96lx_cY_x_FGIr6NeQQSNcn_Qg90hJ-r1dtAs9asF-NpahG4_rlkWl64Ek-y8KhmQP5d9HWLVVy3VTqg2URFBAYd3PRqDnump_hG-Cj9-F0jDPnktCuQ4gLmu0AnQqRA"
                  />
                  <span className="absolute -bottom-1 -right-1 bg-primary text-white w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold border-2 border-white">
                    2
                  </span>
                </div>
                <p className="font-bold text-on-surface text-sm">You</p>
                <p className="text-primary font-mono font-bold text-xs mt-0.5">41.2k VedaXP</p>
              </div>
 
              {/* Leader Rank 3 */}
              <div className="p-6 rounded-[2rem] bg-surface-container-low border border-outline-variant/10 flex flex-col items-center text-center transition-all hover:bg-white hover:shadow-xl hover:shadow-black/5">
                <div className="relative mb-4">
                  <img
                    alt="Mike Thorne"
                    className="w-16 h-16 rounded-full border-2 border-white shadow-md object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCr3M0Or-AOR9JCKmjt1aZjkZLL9XyPFiIAIbPgO6ychM0HNQaMRkLRWq4gNrqI2QEs8eTAmkqB8U9MeNmWvn5SPphNIoc4UnOMlBoiIOaLbzLqtx5rovT3QzXwtk5KwpgKZUmAHjdURrPthDqHSz5SFrYd-7ySY0fYFa5mJhRDtSbldgHbS0JWL0_QTBHNjFa1A4pdlLKC65Hxqa0gR9GCkM9N9e2kWBNc4Cbllx_UyCQR5xCDkUNsOomH8ftnYmlu_1RKAFyg-8o"
                  />
                  <span className="absolute -bottom-1 -right-1 bg-on-surface/40 text-white w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold border-2 border-white">
                    3
                  </span>
                </div>
                <p className="font-bold text-on-surface text-sm">Mike T.</p>
                <p className="text-on-surface-variant font-mono font-bold text-xs mt-0.5">39.5k VedaXP</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <StudentGamificationSection sectionId="gamification" />
    </div>
  );
}
