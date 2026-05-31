"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function StudentDashboard() {
  const router = useRouter();
  
  // Timer countdown hook
  const [timeLeft, setTimeLeft] = useState(42 * 60 + 15);
  const [liveClass, setLiveClass] = useState<any>(null);
  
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

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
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
                
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mt-12 pt-6 border-t border-slate-100">
                  <div className="flex items-center gap-4 cursor-pointer hover:opacity-90" onClick={() => router.push("/student/learning-path")}>
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0 shadow-sm">
                      <span className="material-symbols-outlined text-[24px]">route</span>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-primary uppercase tracking-widest">Active Path</p>
                      <p className="font-headline text-xs font-bold text-on-surface mt-0.5">Resume Web3 Architecture</p>
                    </div>
                  </div>
                  <button
                    onClick={() => router.push("/student/subjects")}
                    className="bg-primary hover:bg-primary/95 text-on-primary px-8 py-4 rounded-2xl font-bold flex items-center gap-3 shadow-xl shadow-primary/20 squishy-button transition-all text-xs self-start sm:self-auto shrink-0"
                  >
                    <span>Explore Subjects</span>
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
        <div className="col-span-12 md:col-span-6 xl:col-span-4">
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
        <div className="col-span-12 md:col-span-6 xl:col-span-4">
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

        {/* Active Path */}
        <div className="col-span-12 xl:col-span-4">
          <div className="light-card rounded-[2.5rem] p-8 flex flex-col justify-between border border-outline-variant/20 shadow-md bg-white">
            <h3 className="font-headline text-sm font-bold flex items-center gap-2 mb-4">
              <span className="material-symbols-outlined text-primary text-[20px]">route</span>
              <span>Active Path</span>
            </h3>
            <div
              onClick={() => router.push("/student/learning-path")}
              className="p-4.5 rounded-2xl bg-surface-container-low border border-outline-variant/20 flex items-center gap-4 cursor-pointer hover:bg-surface-container transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-primary text-[24px]">code</span>
              </div>
              <div className="flex-grow min-w-0">
                <p className="text-sm font-bold text-on-surface truncate">Web3 Architecture</p>
                <p className="text-[11px] text-on-surface-variant font-semibold mt-0.5 opacity-75">
                  Step 4 of 12 • 45% Complete
                </p>
              </div>
              <span className="material-symbols-outlined text-on-surface-variant/40 shrink-0">
                chevron_right
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bento Grid Bottom */}
      <div className="grid grid-cols-12 gap-8">
        {/* Leaderboard standings */}
        <div className="col-span-12 xl:col-span-8">
          <div className="light-card rounded-[2.5rem] p-8 sm:p-10 border border-outline-variant/20 bg-white shadow-lg">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
              <h3 className="font-headline text-[20px] font-bold flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary text-[24px]">
                  emoji_events
                </span>
                <span>Leaderboard Standings</span>
              </h3>
              <button
                onClick={() => router.push("/student/gamification")}
                className="text-primary font-bold text-xs hover:underline px-4 py-2 bg-primary/5 rounded-full transition-colors self-start"
              >
                View Global Ranks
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

        {/* Bonus Task Card */}
        <div className="col-span-12 xl:col-span-4">
          <div className="active-light-card rounded-[2.5rem] p-8 sm:p-10 border border-primary/10 bg-primary/[0.01] h-full flex flex-col justify-between">
            <div className="flex items-center justify-between mb-8">
              <div className="p-3 bg-primary/10 rounded-2xl">
                <span className="material-symbols-outlined text-primary text-[24px]">assignment</span>
              </div>
              <span className="text-[10px] text-primary font-extrabold tracking-widest uppercase">
                Bonus Task
              </span>
            </div>
            
            <div className="flex-grow space-y-2">
              <h4 className="font-headline text-[18px] font-bold text-on-surface">
                Neural Link Calibration
              </h4>
              <p className="text-on-surface-variant text-[13px] leading-relaxed opacity-70">
                Complete a 15-minute focused lab session without leaving the active window for extra VedaXP rewards.
              </p>
            </div>
            
            <div className="mt-8">
              <div className="flex justify-between text-xs font-bold mb-2">
                <span className="text-on-surface-variant">Progression</span>
                <span className="text-primary">0 / 15m</span>
              </div>
              <div className="h-2.5 w-full bg-surface-container rounded-full overflow-hidden">
                <div className="h-full bg-primary w-0"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recommended Content Catalog */}
      <section className="space-y-8 pt-4">
        <div className="flex items-center justify-between">
          <h3 className="font-headline text-2xl text-on-surface font-extrabold tracking-tight">
            Recommended for You
          </h3>
          <button
            onClick={() => router.push("/student/courses")}
            className="text-primary font-bold text-xs hover:underline px-5 py-2.5 bg-primary/5 rounded-full transition-all"
          >
            Explore Library
          </button>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-8">
          {/* Module Card 1 */}
          <div
            onClick={() => router.push("/student/subjects")}
            className="light-card rounded-[2rem] overflow-hidden cursor-pointer group flex flex-col bg-white border border-slate-100"
          >
            <div className="h-44 overflow-hidden relative">
              <img
                alt="Neural networks"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAMheEhr2lkYnKUr3h9wYaKy1jSrwW1VeaK2Hpzx0Eowq0op1MxlZwsD7ivNXhLzXEjcXqbAT-tNhWK7D1RMBgyavW5Uk-ybibpuwqqmDkmvOLqjvLzqda6dTNn4rTrbsicav4ic0whBTjLBJbPAe7-vvBP8MycJo2-lcXyctRntgT2jwSDo-owhgCBTNMMITBr9xecxnzbwwiMqlQnpBULXhu5L1ALaM7-jZHP5MXCiHCUYgrHNmk_bNqAghbafYLHg3YtD5w_bCQ"
              />
            </div>
            <div className="p-6 space-y-2 flex-grow flex flex-col justify-between">
              <p className="text-[10px] font-bold text-secondary uppercase tracking-widest opacity-70">
                Data Science
              </p>
              <h5 className="font-headline text-sm font-bold text-on-surface leading-snug group-hover:text-primary transition-colors">
                Visualizing Global Neural Networks
              </h5>
            </div>
          </div>

          {/* Module Card 2 */}
          <div
            onClick={() => router.push("/student/subjects")}
            className="light-card rounded-[2rem] overflow-hidden cursor-pointer group flex flex-col bg-white border border-slate-100"
          >
            <div className="h-44 overflow-hidden relative">
              <img
                alt="Nuclear basics"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBVSMSuohYBAMy2AR7ASH7PHXfCcJHYqX3GsROxzbAY2cLTRJzhNYoYVAnLbZeCA4pcRWpAbO6Qa_sb-erKKPpwxv0km626kkHHMDTiaOYkQOgAEXAdBZ2Huvu-zIsDjfKOjbxUJqyUOWTpe4EkF3ccl8pZsvnsK1MBBnfQvHop5WwgHenDZNm0uQt4j__nsIdIfwxfOwr39lMa7iqNKGgIA2WJpIKaktHDwlZemYxlteTrGhrBS7XiUh7GZXRqoGvDA1IcEYiXdrM"
              />
            </div>
            <div className="p-6 space-y-2 flex-grow flex flex-col justify-between">
              <p className="text-[10px] font-bold text-primary uppercase tracking-widest opacity-70">
                Engineering
              </p>
              <h5 className="font-headline text-sm font-bold text-on-surface leading-snug group-hover:text-primary transition-colors">
                Fusion Reactor Core Basics
              </h5>
            </div>
          </div>

          {/* Module Card 3 */}
          <div
            onClick={() => router.push("/student/subjects")}
            className="light-card rounded-[2rem] overflow-hidden cursor-pointer group flex flex-col bg-white border border-slate-100"
          >
            <div className="h-44 overflow-hidden relative">
              <img
                alt="Algorithmic trades"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5pR59Y5MciJ2PsgHDvSxVFU8k4_6ieOD1pBLkwOQrv4F6grdjagr7M1_qIW4pvPpfHifQ6ExElzueLwRpTzczZyd1rD2-KbO0h5UtpGgt-COy_Huw0vQF4QXLB-jTg15qlxqBlUjR2rBY-GGXBnrft5EVO7FJs89ndxKCftASwGe1kSyVuoOjnFgzTILt6wFDfBDmIevVPQ5MWo6lx1nCXnnU6rsAbVCQvr0yAS0b6_yTBHOnHvwn1fcTrSx85g4gjLe2dzqb4zE"
              />
            </div>
            <div className="p-6 space-y-2 flex-grow flex flex-col justify-between">
              <p className="text-[10px] font-bold text-secondary uppercase tracking-widest opacity-70">
                Economics
              </p>
              <h5 className="font-headline text-sm font-bold text-on-surface leading-snug group-hover:text-primary transition-colors">
                Algorithmic Trade Models
              </h5>
            </div>
          </div>

          {/* Module Card 4 */}
          <div
            onClick={() => router.push("/student/subjects")}
            className="light-card rounded-[2rem] overflow-hidden cursor-pointer group flex flex-col bg-white border border-slate-100"
          >
            <div className="h-44 overflow-hidden relative">
              <img
                alt="RISC-V architectures"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAhi-RKNHkOhzStMKz5tTEQ0Q0_PUafRbIP5wc6WaE1ON3zI3J5Tr2OSVH0P77BmIv7rG-Vej1c7LOZR3XFKTz7WhozBKnGgW5elgqyAYq3bHQfIgPvmL2AFBQX3tDxafCsXZQCtGZYq3LqOdOcaykXVRiCQhHA27Pfga3GacevjVp_TFsynSjYR8fGMX31JLgyQu8OHuXdolW-StPHQy9vzMbRZLotIIiQd53y8-proyR9mnZt6tku16f-QDO2f0Dbn5g2ZriMx8s"
              />
            </div>
            <div className="p-6 space-y-2 flex-grow flex flex-col justify-between">
              <p className="text-[10px] font-bold text-primary uppercase tracking-widest opacity-70">
                Hardware
              </p>
              <h5 className="font-headline text-sm font-bold text-on-surface leading-snug group-hover:text-primary transition-colors">
                RISC-V Architecture Deep Dive
              </h5>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}