"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function TeacherDashboard() {
  const router = useRouter();

  const statistics = [
    { title: "Total Undergraduates", count: "56", tag: "All Portals Active", icon: "groups", color: "text-primary bg-primary/10", tagColor: "bg-emerald-50 text-emerald-700 border-emerald-100 dark:bg-emerald-950/20 dark:text-emerald-400 dark:border-emerald-900/30" },
    { title: "Assignments Issued", count: "14", tag: "4 Pending Evaluation", icon: "assignment", color: "text-secondary bg-secondary/10", tagColor: "bg-amber-50 text-amber-700 border-amber-100 dark:bg-amber-950/20 dark:text-amber-400 dark:border-amber-900/30" },
    { title: "Active Classes", count: "6", tag: "Term 1 Syllabi Complete", icon: "menu_book", color: "text-tertiary bg-tertiary-container/20", tagColor: "bg-sky-50 text-sky-700 border-sky-100 dark:bg-sky-950/20 dark:text-sky-400 dark:border-sky-900/30" }
  ];

  const [recentClasses, setRecentClasses] = useState<any[]>([]);
  
  // Safety Delete Modal State
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [classToDelete, setClassToDelete] = useState<{ id: string; title: string } | null>(null);
  const [deleteConfirmText, setDeleteConfirmText] = useState("");
  const [deleteError, setDeleteError] = useState("");

  const defaultClasses = [
    {
      id: "default-1",
      title: "Quantum Physics: Beyond the Standard Model",
      instructor: "Dr. Julian Thorne",
      instructorTitle: "Research Fellow",
      instructorAvatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuC5VOlMrltE34dkKpEHO8LXYsTn2xAmb2ZaRx7jD-1GRyrQNwdy-GkwMvXacuk8Vz0rnu3hmi3KAz_zsc6t-7zG-R2nAWsK0qACLCxe5P9rNKM65Aoew3o8Ap3L3A5BKnbxBgJKU0cCaLh_k9tWo8EMlVqEs4qvu3EVdY0xmjmuiOluFYv75U4ORHaHuWQWGeJuw3MVtIJMvTX8EVeU3JCDN2-agb8YhXL7hCytpM2Kh7nnyZR4JYwfCaD_P3tmrS08yqmm1JmTfsA",
      date: new Date().toISOString().split("T")[0],
      startTime: "10:00 AM",
      endTime: "11:30 AM",
      cohort: "Grade 12 - Quantum Advanced",
      maxAttendance: 100,
      attendingCount: 124,
      status: "Live Now"
    },
    {
      id: "default-2",
      title: "Neural Networks: Custom Architectures",
      instructor: "Elena Rodriguez",
      instructorTitle: "AI Engineering Lead",
      instructorAvatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDFDpxg26_J6xH4yEXnQ7N5KCunW6-3Gl06w7i7-fTaCOil87lGXANeHHbVZ8zCJCuC3o5K75_ePjskV2BuUe6tpd53JIBcbb7NfkXJb1on3xUnP_qODKCaRziwT3Ev3F-81AN8yhco41VMXUDQsBSR0AbkDayfxguhzf74rGT00U6M43FtOw5sf2bExBLUZyow8Uom-vmHbac3N0sPtY0F_u_nirR9HyrQKzZyUmvJnGgvfhHiYRpLob3RtJQjBu-AL760K-zA5_I",
      date: new Date().toISOString().split("T")[0],
      startTime: "02:30 PM",
      endTime: "04:00 PM",
      cohort: "Grade 11 - STEM B",
      maxAttendance: 60,
      attendingCount: 42,
      status: "Upcoming"
    },
    {
      id: "default-3",
      title: "Behavioral Economics in Product Design",
      instructor: "Markus Vogel",
      instructorTitle: "Product Strategy Dir.",
      instructorAvatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBtonxokiUoaBiYqMfRZlVNqerYE0DCqt3h8YffP4UDB_V-6QAZPD61ghQ8GY9FLmLCnMXjQtEsqkI81MfK1zUmzuicaqgvIhT7pxOH8x8njBkswFju6maSxMxcaaWkUBbTboHtTin73reVvD70yrXZ8OvUsmV8K3Repo6icAPCdeqCuE7oZ4SZEebhwD5kWmy_UzPAu5t88flcIiThK3MUNVpLl6she8USFGyzl_EG8A6vuxHnYJEibuT9oBk3r4H8eClPFr4INYI",
      date: new Date().toISOString().split("T")[0],
      startTime: "05:45 PM",
      endTime: "07:15 PM",
      cohort: "Grade 11 - STEM A",
      maxAttendance: 80,
      attendingCount: 0,
      status: "Upcoming"
    }
  ];

  useEffect(() => {
    const loadClasses = () => {
      const stored = localStorage.getItem("scheduledClasses");
      const classesList = stored ? JSON.parse(stored) : defaultClasses;
      if (!stored) {
        localStorage.setItem("scheduledClasses", JSON.stringify(defaultClasses));
      }
      
      const formatted = classesList.map((cls: any) => {
        const isLive = cls.status === "Live Now" || cls.date === new Date().toISOString().split("T")[0];
        return {
          id: cls.id,
          title: cls.title,
          time: `${cls.startTime} - ${cls.endTime}`,
          room: `Room VED-${cls.cohort.includes("STEM A") ? "X42" : cls.cohort.includes("STEM B") ? "L18" : "N99"}`,
          students: `${cls.attendingCount} Enrolled`,
          status: isLive ? "Active Now" : "Upcoming"
        };
      });
      setRecentClasses(formatted);
    };

    loadClasses();

    // Sync when storage is updated in another tab/window
    const handleStorage = (e: StorageEvent) => {
      if (e.key === "scheduledClasses") {
        const classesList = JSON.parse(e.newValue || "[]");
        const formatted = classesList.map((cls: any) => {
          const isLive = cls.status === "Live Now" || cls.date === new Date().toISOString().split("T")[0];
          return {
            id: cls.id,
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
        const formatted = classesList.map((cls: any) => {
          const isLive = cls.status === "Live Now" || cls.date === new Date().toISOString().split("T")[0];
          return {
            id: cls.id,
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

  const handleDeleteClick = (id: string, title: string) => {
    setClassToDelete({ id, title });
    setShowDeleteModal(true);
    setDeleteConfirmText("");
    setDeleteError("");
  };

  const confirmDeleteClass = () => {
    if (deleteConfirmText !== "DELETE") {
      setDeleteError("Safety lock: Please type the word 'DELETE' to confirm.");
      return;
    }

    if (!classToDelete) return;

    const stored = localStorage.getItem("scheduledClasses");
    const currentClasses = stored ? JSON.parse(stored) : defaultClasses;
    
    // Deleting associated sessions in scheduledClasses array
    const updatedClasses = currentClasses.filter((cls: any) => cls.id !== classToDelete.id);
    localStorage.setItem("scheduledClasses", JSON.stringify(updatedClasses));

    // Force update state
    const formatted = updatedClasses.map((cls: any) => {
      const isLive = cls.status === "Live Now" || cls.date === new Date().toISOString().split("T")[0];
      return {
        id: cls.id,
        title: cls.title,
        time: `${cls.startTime} - ${cls.endTime}`,
        room: `Room VED-${cls.cohort.includes("STEM A") ? "X42" : cls.cohort.includes("STEM B") ? "L18" : "N99"}`,
        students: `${cls.attendingCount} Enrolled`,
        status: isLive ? "Active Now" : "Upcoming"
      };
    });
    setRecentClasses(formatted);

    // Reset delete modal
    setShowDeleteModal(false);
    setClassToDelete(null);
    setDeleteConfirmText("");
    setDeleteError("");
  };

  return (
    <div className="space-y-12 relative">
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
              <span className={`text-[10px] font-bold px-2.5 py-1 rounded-md mt-2 inline-block border ${stat.tagColor}`}>
                {stat.tag}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Full-Width Class Management Panel */}
      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-12">
          <div className="glass-card rounded-[2.5rem] p-8 sm:p-10 space-y-8">
            <div className="flex justify-between items-center">
              <h3 className="font-headline text-lg font-extrabold text-on-surface">Scheduled Lectures Today</h3>
              <button
                onClick={() => router.push("/teacher/schedule-class")}
                className="text-primary font-bold text-xs hover:underline px-5 py-2.5 bg-primary/5 rounded-full transition-all"
              >
                Schedule New Class
              </button>
            </div>
            
            <div className="space-y-4">
              {recentClasses.length > 0 ? (
                recentClasses.map((cls, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl border border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4 bg-white dark:bg-slate-900/60 shadow-sm hover:shadow-md transition-all animate-fade-in"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        cls.status === "Active Now" ? "bg-[#10b981]/10 text-[#047857]" : "bg-slate-100 dark:bg-slate-800 text-slate-450 dark:text-slate-500"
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
                      <span className="text-[11px] font-bold text-primary bg-primary/5 px-2.5 py-1 rounded-md border border-primary/10 dark:bg-primary-fixed/10 dark:text-primary-fixed-dim dark:border-primary-fixed/20">
                        {cls.students}
                      </span>
                      <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md ${
                        cls.status === "Active Now" 
                          ? "bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400" 
                          : "bg-slate-100 text-slate-500 dark:bg-slate-800/60 dark:text-slate-400"
                      }`}>
                        {cls.status}
                      </span>
                      
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => router.push(`/teacher/classroom?classId=${cls.id}`)}
                          className="px-4 py-2 bg-primary hover:bg-primary/95 text-on-primary text-xs font-bold rounded-xl shadow-md transition-all active:scale-95 flex items-center gap-1.5 cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-[15px]">sensors</span>
                          <span>Start Class</span>
                        </button>
                        
                        <button
                          onClick={() => handleDeleteClick(cls.id, cls.title)}
                          className="p-2 bg-error/5 hover:bg-error/15 text-error rounded-xl transition-all active:scale-95 flex items-center justify-center cursor-pointer border border-error/10"
                          title="Delete Class"
                        >
                          <span className="material-symbols-outlined text-[18px]">delete_outline</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-8 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 flex flex-col items-center justify-center text-center bg-slate-50/20 dark:bg-slate-800/10 min-h-[220px]">
                  <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 dark:text-slate-500 shadow-inner mb-4">
                    <span className="material-symbols-outlined text-[24px]">event_busy</span>
                  </div>
                  <h4 className="font-bold text-sm text-on-surface mb-1">No Lectures Scheduled Today</h4>
                  <p className="text-[11px] text-on-surface-variant font-semibold max-w-xs leading-relaxed opacity-75">
                    You haven't scheduled any lectures for today. Click the button above to publish your first class!
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* DOUBLE-CONFIRMATION SAFETY POPUP MODAL */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[999] flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-[2rem] p-6 sm:p-8 max-w-md w-full shadow-2xl space-y-6 animate-scale-up">
            <div className="flex items-center gap-3 text-error">
              <span className="material-symbols-outlined text-[32px]">warning</span>
              <h3 className="font-headline text-lg font-extrabold text-on-surface">Confirm Class Deletion</h3>
            </div>
            
            <div className="space-y-3 text-xs sm:text-sm leading-relaxed text-on-surface-variant opacity-90 font-medium">
              <p>
                Are you sure you want to cancel and delete the following class session?
              </p>
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700">
                <span className="text-[10px] font-bold text-primary uppercase block">Topic</span>
                <span className="font-extrabold text-on-surface block mt-0.5">{classToDelete?.title}</span>
              </div>
              <p className="text-error font-semibold flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px]">info</span>
                <span>Warning: This will remove the session from all student dashboards instantly.</span>
              </p>
            </div>

            {/* Validation Checkbox/Input */}
            <div className="space-y-2">
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                Type <span className="text-error font-bold font-mono">DELETE</span> below to confirm:
              </label>
              <input
                type="text"
                placeholder="Type 'DELETE' here..."
                value={deleteConfirmText}
                onChange={(e) => {
                  setDeleteConfirmText(e.target.value);
                  setDeleteError("");
                }}
                className="w-full border border-slate-200 dark:border-slate-700 rounded-2xl p-4 text-xs font-semibold bg-white dark:bg-slate-850"
              />
              {deleteError && (
                <p className="text-red-500 text-xs font-bold px-1">{deleteError}</p>
              )}
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={confirmDeleteClass}
                disabled={deleteConfirmText !== "DELETE"}
                className={`flex-1 py-3.5 rounded-2xl font-bold text-xs shadow-md transition-all flex items-center justify-center gap-1.5 ${
                  deleteConfirmText === "DELETE"
                    ? "bg-error text-white hover:brightness-105"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-not-allowed border dark:border-slate-700"
                }`}
              >
                <span className="material-symbols-outlined text-[15px]">delete</span>
                <span>Delete Class</span>
              </button>
              <button
                onClick={() => {
                  setShowDeleteModal(false);
                  setClassToDelete(null);
                  setDeleteConfirmText("");
                  setDeleteError("");
                }}
                className="flex-1 py-3.5 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-350 hover:bg-slate-100 border border-slate-200 dark:border-slate-700 font-bold rounded-2xl text-xs transition-all flex items-center justify-center gap-1.5"
              >
                <span className="material-symbols-outlined text-[15px]">close</span>
                <span>Cancel</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}