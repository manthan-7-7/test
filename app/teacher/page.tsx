"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function TeacherDashboard() {
  const router = useRouter();

  const statistics = [
    { title: "Total Undergraduates", count: "56", tag: "All Portals Active", icon: "groups", color: "text-primary bg-primary/10" },
    { title: "Assignments Issued", count: "14", tag: "4 Pending Evaluation", icon: "assignment", color: "text-secondary bg-secondary/10" },
    { title: "Active Classes", count: "6", tag: "Term 1 Syllabi Complete", icon: "menu_book", color: "text-tertiary bg-tertiary-container/20" }
  ];

  const [recentClasses, setRecentClasses] = useState<any[]>([]);

  useEffect(() => {
    const loadClasses = () => {
      const stored = localStorage.getItem("scheduledClasses");
      if (stored) {
        const classesList = JSON.parse(stored);
        const userClasses = classesList.filter((cls: any) => cls.isUserScheduled);
        const formatted = userClasses.map((cls: any) => {
          const isLive = cls.status === "Live Now" || cls.date === new Date().toISOString().split("T")[0];
          return {
            title: cls.title,
            time: `${cls.startTime} - ${cls.endTime}`,
            room: `Room VED-${cls.cohort.includes("STEM A") ? "X42" : cls.cohort.includes("STEM B") ? "L18" : "N99"}`,
            students: `${cls.attendingCount} Enrolled`,
            status: isLive ? "Active Now" : "Upcoming"
          };
        });
        setRecentClasses(formatted);
      } else {
        setRecentClasses([]);
      }
    };

    loadClasses();

    // Sync when storage is updated in another tab/window
    const handleStorage = (e: StorageEvent) => {
      if (e.key === "scheduledClasses") {
        const classesList = JSON.parse(e.newValue || "[]");
        const userClasses = classesList.filter((cls: any) => cls.isUserScheduled);
        const formatted = userClasses.map((cls: any) => {
          const isLive = cls.status === "Live Now" || cls.date === new Date().toISOString().split("T")[0];
          return {
            title: cls.title,
            time: `${cls.startTime} - ${cls.endTime}`,
            room: `Room VED-${cls.cohort.includes("STEM A") ? "X42" : cls.cohort.includes("STEM B") ? "L18" : "N99"}`,
            students: `${cls.attendingCount} Enrolled`,
            status: isLive ? "Active Now" : "Upcoming"
          };
        });
        setRecentClasses(formatted);
      }
    };
    window.addEventListener("storage", handleStorage);

    // Sync when route shifts inside the same SPA session
    const interval = setInterval(() => {
      const stored = localStorage.getItem("scheduledClasses");
      if (stored) {
        const classesList = JSON.parse(stored);
        const userClasses = classesList.filter((cls: any) => cls.isUserScheduled);
        const formatted = userClasses.map((cls: any) => {
          const isLive = cls.status === "Live Now" || cls.date === new Date().toISOString().split("T")[0];
          return {
            title: cls.title,
            time: `${cls.startTime} - ${cls.endTime}`,
            room: `Room VED-${cls.cohort.includes("STEM A") ? "X42" : cls.cohort.includes("STEM B") ? "L18" : "N99"}`,
            students: `${cls.attendingCount} Enrolled`,
            status: isLive ? "Active Now" : "Upcoming"
          };
        });
        setRecentClasses(formatted);
      }
    }, 1500);

    return () => {
      window.removeEventListener("storage", handleStorage);
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="space-y-12">
      {/* Header Panel */}
      <section className="mb-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-outline-variant/20 pb-6">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-on-surface font-headline">
              Teacher Dashboard
            </h1>
            <p className="text-on-surface-variant mt-1.5 text-sm sm:text-base leading-relaxed opacity-80">
              Manage classes, review active student assignments, and track grade statistics across portals.
            </p>
          </div>
          <div className="px-4 py-2 bg-primary/5 text-primary text-xs font-bold rounded-xl border border-primary/10 self-start md:self-auto shadow-sm">
            School Year: 2026-2027
          </div>
        </div>
      </section>

      {/* METRICS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {statistics.map((stat, idx) => (
          <div
            key={idx}
            className="glass-card rounded-[2.5rem] p-8 flex items-center gap-6"
          >
            <div className={`w-16 h-16 rounded-2.5xl flex items-center justify-center shrink-0 ${stat.color}`}>
              <span className="material-symbols-outlined text-[32px]">{stat.icon}</span>
            </div>
            <div>
              <h3 className="text-on-surface-variant text-xs font-bold uppercase tracking-wider">
                {stat.title}
              </h3>
              <p className="text-3xl font-extrabold text-on-surface mt-1 font-mono">
                {stat.count}
              </p>
              <span className="text-[10px] font-bold text-on-surface-variant/80 bg-slate-50 px-2.5 py-1 rounded-md mt-2 inline-block border border-slate-100">
                {stat.tag}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Classes & Whiteboard Bento Split */}
      <div className="grid grid-cols-12 gap-8">
        
        {/* Left Bento: Lecture Schedules */}
        <div className="col-span-12 xl:col-span-8">
          <div className="glass-card rounded-[2.5rem] p-8 sm:p-10 space-y-8">
            <div className="flex justify-between items-center">
              <h3 className="font-headline text-lg font-extrabold text-on-surface">Scheduled Lectures Today</h3>
              <button
                onClick={() => router.push("/teacher/schedule-class")}
                className="text-primary font-bold text-xs hover:underline px-4 py-2 bg-primary/5 rounded-full"
              >
                Schedule Class
              </button>
            </div>
            
            <div className="space-y-4">
              {recentClasses.length > 0 ? (
                recentClasses.map((cls, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl border border-slate-100 flex flex-wrap items-center justify-between gap-4 bg-white shadow-sm hover:shadow-md transition-shadow animate-fade-in"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        cls.status === "Active Now" ? "bg-[#10b981]/10 text-[#047857]" : "bg-slate-100 text-slate-450"
                      }`}>
                        <span className="material-symbols-outlined text-[20px]">
                          {cls.status === "Active Now" ? "sensors" : "calendar_today"}
                        </span>
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-on-surface">{cls.title}</h4>
                        <p className="text-[11px] text-on-surface-variant font-medium mt-0.5 opacity-70">
                          {cls.time} • {cls.room}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <span className="text-[11px] font-bold text-on-surface-variant bg-slate-50 px-2.5 py-1 rounded-md border border-slate-100 font-semibold">
                        {cls.students}
                      </span>
                      <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md ${
                        cls.status === "Active Now" ? "bg-[#10b981]/15 text-[#047857]" : "bg-slate-100 text-slate-400"
                      }`}>
                        {cls.status}
                      </span>
                      <button
                        onClick={() => router.push(`/teacher/classroom?classId=${idx}`)}
                        className="px-4 py-2 bg-primary hover:bg-primary/95 text-on-primary text-xs font-bold rounded-xl shadow-md transition-all active:scale-95 flex items-center gap-1.5"
                      >
                        <span className="material-symbols-outlined text-[15px]">sensors</span>
                        <span>Start Class</span>
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-8 rounded-2xl border border-dashed border-slate-200 flex flex-col items-center justify-center text-center bg-slate-50/20 min-h-[220px]">
                  <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 shadow-inner mb-4">
                    <span className="material-symbols-outlined text-[24px]">event_busy</span>
                  </div>
                  <h4 className="font-bold text-sm text-on-surface mb-1">No Lectures Scheduled Today</h4>
                  <p className="text-[11px] text-on-surface-variant font-semibold max-w-xs leading-relaxed opacity-75">
                    You haven&apos;t scheduled any lectures for today. Click the button above to publish your first class!
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Bento: Interactive Whiteboard Promotion */}
        <div className="col-span-12 xl:col-span-4">
          <div className="active-light-card rounded-[2.5rem] p-8 sm:p-10 border border-primary/10 bg-primary/[0.01] h-full flex flex-col justify-between min-h-[320px]">
            <div className="space-y-6">
              <div className="w-14 h-14 bg-primary/10 rounded-2.5xl flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-[30px]">gesture</span>
              </div>
              <div className="space-y-2">
                <h3 className="font-headline text-lg font-extrabold text-on-surface">Interactive Whiteboard</h3>
                <p className="text-xs text-on-surface-variant leading-relaxed font-semibold opacity-75">
                  Launch the virtual vector whiteboard simulator. Explain complex lattices and math concepts using custom color brushes in real-time.
                </p>
              </div>
            </div>
            
            <button
              onClick={() => router.push("/teacher/whiteboard")}
              className="w-full py-4.5 bg-primary text-on-primary font-bold rounded-2xl shadow-xl shadow-primary/20 hover:brightness-105 transition-all text-xs flex items-center justify-center gap-2"
            >
              <span>Launch Whiteboard</span>
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}