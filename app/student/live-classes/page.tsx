"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function StudentLiveClasses() {
  const router = useRouter();
  const [classCode, setClassCode] = useState("");
  const [activeTab, setActiveTab] = useState("Today");
  const [classes, setClasses] = useState<any[]>([]);

  useEffect(() => {
    const loadClasses = () => {
      let stored = localStorage.getItem("scheduledClasses");
      if (!stored) {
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
            attendingCount: 1240,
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
        localStorage.setItem("scheduledClasses", JSON.stringify(defaultClasses));
        stored = JSON.stringify(defaultClasses);
      }
      setClasses(JSON.parse(stored));
    };

    loadClasses();

    // Sync when storage is updated in another tab/window
    const handleStorage = (e: StorageEvent) => {
      if (e.key === "scheduledClasses") {
        setClasses(JSON.parse(e.newValue || "[]"));
      }
    };
    window.addEventListener("storage", handleStorage);

    // Sync when route shifts inside the same SPA session
    const interval = setInterval(() => {
      const stored = localStorage.getItem("scheduledClasses");
      if (stored) {
        setClasses(JSON.parse(stored));
      }
    }, 1500);

    return () => {
      window.removeEventListener("storage", handleStorage);
      clearInterval(interval);
    };
  }, []);

  const handleConnect = () => {
    if (classCode.trim()) {
      alert(`Connecting to classroom: ${classCode}`);
      router.push("/student/subjects"); // Redirects to class details
    }
  };

  // Filter classes based on selected activeTab and restrict exclusively to teacher-scheduled ones
  const filteredClasses = classes.filter((cls) => {
    if (!cls.isUserScheduled) return false;

    if (activeTab === "Today") {
      const todayStr = new Date().toISOString().split("T")[0];
      return cls.date === todayStr;
    }
    return true; // "This Week" shows all scheduled sessions
  });

  return (
    <div className="space-y-12">
      {/* Header Section */}
      <section className="mb-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div className="max-w-3xl">
            <h2 className="font-headline text-3xl sm:text-[40px] text-on-surface mb-4 font-extrabold tracking-tight">
              Live Classrooms
            </h2>
            <p className="text-on-surface-variant max-w-2xl text-sm sm:text-base leading-relaxed opacity-80 font-semibold">
              Connect with leading industry mentors in real-time. Boost your mastery through interactive live sessions designed for deep collaborative learning.
            </p>
          </div>
          <div className="flex gap-2 p-1.5 bg-surface-container-low rounded-2xl border border-outline-variant/30 shrink-0 self-start md:self-auto shadow-inner">
            <button
              onClick={() => setActiveTab("Today")}
              className={`px-6 py-2.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === "Today"
                  ? "bg-white text-primary shadow-sm border border-outline-variant/10"
                  : "text-on-surface-variant hover:text-primary"
              }`}
            >
              Today
            </button>
            <button
              onClick={() => setActiveTab("This Week")}
              className={`px-6 py-2.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === "This Week"
                  ? "bg-white text-primary shadow-sm border border-outline-variant/10"
                  : "text-on-surface-variant hover:text-primary"
              }`}
            >
              This Week
            </button>
          </div>
        </div>
      </section>

      {/* Classes Bento Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {filteredClasses.length > 0 ? (
          filteredClasses.map((cls, idx) => {
            const isLive = cls.status === "Live Now" || cls.id === "default-1" || cls.date === new Date().toISOString().split("T")[0];
            return (
              <article
                key={cls.id}
                className={`bg-white rounded-[2rem] p-8 flex flex-col relative group transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 border border-outline-variant/30 border-l-8 ${
                  isLive ? "border-l-[#10b981] glow-primary" : "border-l-primary"
                }`}
              >
                <div className="flex justify-between items-start mb-8">
                  {isLive ? (
                    <div className="flex items-center gap-2.5 px-4 py-1.5 bg-[#ecfdf5] border border-[#10b981]/10 rounded-full text-[#047857] text-[11px] font-extrabold uppercase tracking-wider shrink-0">
                      <span className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse"></span>
                      Live Now
                    </div>
                  ) : (
                    <div className="px-4 py-1.5 bg-surface-container-low border border-outline-variant/20 rounded-full text-on-surface-variant text-[11px] font-extrabold uppercase tracking-wider shrink-0">
                      Upcoming
                    </div>
                  )}
                  
                  {isLive ? (
                    <div className="text-on-surface-variant text-[11px] font-bold flex items-center gap-1.5 bg-surface-container-low px-3 py-1.5 rounded-lg shrink-0">
                      <span className="material-symbols-outlined text-[16px]">groups</span>
                      <span>{cls.attendingCount >= 1000 ? `${(cls.attendingCount / 1000).toFixed(1)}k` : cls.attendingCount} attending</span>
                    </div>
                  ) : (
                    <div className="text-primary text-[11px] font-extrabold flex items-center gap-1.5 shrink-0">
                      <span className="material-symbols-outlined text-[16px]">schedule</span>
                      <span>Starts at {cls.startTime}</span>
                    </div>
                  )}
                </div>

                <div className="flex-1 mb-8">
                  <h3 className="font-headline text-lg font-extrabold text-on-surface mb-4 group-hover:text-primary transition-colors leading-snug">
                    {cls.title}
                  </h3>
                  <p className="text-on-surface-variant text-xs sm:text-sm leading-relaxed opacity-90 font-medium">
                    Cohort Target: {cls.cohort} • Max Attendance Limit: {cls.maxAttendance} scholars. Connect and accelerate your tech &amp; engineering milestones.
                  </p>
                </div>

                <div className="flex items-center justify-between mt-auto pt-6 border-t border-slate-50">
                  <div className="flex items-center gap-3">
                    <img
                      className="w-12 h-12 rounded-full object-cover border-2 border-primary/10 shadow-sm"
                      src={cls.instructorAvatar}
                      alt={cls.instructor}
                    />
                    <div>
                      <p className="text-xs font-extrabold text-on-surface">{cls.instructor}</p>
                      <p className="text-[10px] text-on-surface-variant/80 font-bold">{cls.instructorTitle}</p>
                    </div>
                  </div>
                  {isLive ? (
                    <button
                      onClick={() => router.push(`/student/classroom?classId=${cls.id || idx}`)}
                      className="w-12 h-12 bg-primary text-on-primary rounded-2xl shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all flex items-center justify-center animate-pulse"
                    >
                      <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                    </button>
                  ) : (
                    <button className="px-5 py-2 bg-surface-container-low border border-outline-variant/20 text-on-surface font-extrabold rounded-xl hover:bg-primary/5 hover:text-primary transition-all text-xs">
                      Notify Me
                    </button>
                  )}
                </div>
              </article>
            );
          })
        ) : (
          <div className="bg-white rounded-[2rem] p-8 flex flex-col items-center justify-center text-center border border-outline-variant/30 border-l-8 border-l-primary min-h-[320px] bg-gradient-to-br from-white to-slate-50/10">
            <div className="w-14 h-14 rounded-full bg-slate-50 border border-outline-variant/20 flex items-center justify-center text-primary shadow-sm mb-6">
              <span className="material-symbols-outlined text-[28px]">calendar_today</span>
            </div>
            <h4 className="font-headline text-base font-extrabold text-on-surface mb-2">No Live Classes Scheduled</h4>
            <p className="text-on-surface-variant text-xs max-w-xs leading-relaxed opacity-75 font-semibold">
              Your instructor hasn&apos;t scheduled any live classes for {activeTab.toLowerCase()}. Please check back later!
            </p>
          </div>
        )}

        {/* LIVE WORKSHOP (Static large card for Premium bio-hacking masterclass) */}
        <article className="bg-white rounded-[2.5rem] p-8 sm:p-10 flex flex-col relative group transition-all duration-700 hover:shadow-2xl border border-outline-variant/30 border-l-8 border-l-secondary glow-primary xl:col-span-2 overflow-hidden bg-gradient-to-br from-white to-slate-50/20">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-2.5 px-4 py-2 bg-secondary/10 border border-secondary/20 rounded-full text-secondary text-[11px] font-extrabold uppercase tracking-widest shrink-0 self-start">
              <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
              Live Workshop
            </div>
            <div className="text-on-surface-variant text-[11px] font-semibold flex items-center gap-6 sm:gap-8 self-end sm:self-auto">
              <span className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[18px] opacity-75">groups</span>
                <span>342 active</span>
              </span>
              <span className="flex items-center gap-1.5 text-secondary font-bold">
                <span className="material-symbols-outlined text-[18px]">verified</span>
                <span>Premium Event</span>
              </span>
            </div>
          </div>
          
          <div className="flex flex-col lg:flex-row gap-8 items-center flex-1">
            <div className="flex-1 space-y-6">
              <h3 className="font-headline text-2xl sm:text-[34px] text-on-surface font-extrabold group-hover:text-primary transition-colors leading-tight">
                Masterclass: Advanced Bio-hacking for Performance
              </h3>
              <p className="text-on-surface-variant text-xs sm:text-sm leading-relaxed opacity-95">
                Exploring the intersection of nutrition, sleep science, and wearable tech to optimize your learning cycles and mental focus.
              </p>
              <div className="flex gap-4 flex-wrap pt-2">
                <button
                  onClick={() => router.push("/student/subjects")}
                  className="px-8 py-4 bg-primary text-on-primary font-extrabold rounded-2xl shadow-xl shadow-primary/20 hover:scale-102 active:scale-98 transition-all flex items-center gap-3 text-xs"
                >
                  <span>Join Session</span>
                  <span className="material-symbols-outlined text-[16px]">bolt</span>
                </button>
                <button className="px-6 py-4 border border-outline-variant/30 text-on-surface font-bold rounded-2xl hover:bg-surface-container-low transition-all text-xs bg-white">
                  Workshop Docs
                </button>
              </div>
            </div>
            
            <div className="hidden lg:block w-56 h-56 rounded-3xl overflow-hidden relative border-4 border-white shadow-xl shrink-0 group-hover:scale-105 transition-transform duration-700">
              <img
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDA60_XmCk9x4JGlTUKWiSA90i-yP2r-g3xrzrXQTDl2TTPWO2NKi0CKCXQWSpRATeURWmdXL8riaLmdQct9Id3RjKOEsz3qyghL8covZOdGjYSWbDGGu760tUvgJejtPks5QYMVF2LAuGOuYSCmlcaO3YaJI3i7owzoqbr2v0HAdtWvwIWIvZq8uKtcTVd-K26-dUBkaB0aGLcsISP6bYjLjWc-jsjtXArH8cf6fpTCHAxkHHfBqQ-IaFLk1zfMR0ZEeECKazvOHU"
                alt="Bio-hacking Workshop"
              />
            </div>
          </div>
          
          <div className="flex items-center gap-4 mt-8 pt-6 border-t border-slate-50">
            <div className="flex -space-x-3.5 shrink-0">
              <img className="w-8 h-8 rounded-full border-2 border-white object-cover shadow-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBe5zZDTt4JKrh6GjF5sF_dv5bNZ5RAL7MUhCBC5uy_CV_aSJnj5gwk4EpQsBWzqEm7LgVDJDH91cec2UNkkqkho9XxZ43j8XACGLkA-4zmpYTr5FaBMzmql0h9iuvRTcjemJItzMP6yO_mP1YaB92K9xIwiLH5GEyeiagXeM71qJYK9CgmX6T0prM0iZA25jSSZ2RQ-BgES5j-rLLa8wm1-xzgwvXoSjgdniL9ffG5CjFGLtv5-vydGrwDkICsDWnhEfDA8IsNw6I" alt="Cohort Student 1" />
              <img className="w-8 h-8 rounded-full border-2 border-white object-cover shadow-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA2b5bhnRmnNVn6TnBSTzE8g4Y88KDx8ChIUC7tZrzVxWLoiYRvig1G4OPdbqFAYcR-WbikPk4bjOA02OMMhJ48o4AwfaFpmt-0TM9E5itKpp3wVPI5XP3Cn1qdRKdZAOr24yEVH9gVOrpVTd_Rq0tkPC7C_8cBz13ydDIZECCdbt7zZjriPCcPY43FneMQu2rqRPmnhIU7dAqeWoM0cSQizeRo7eImmxXu3B1VBM0gz5jJU8xfWio28u0jEt1KAip7bc_PWaYlLa0" alt="Cohort Student 2" />
              <div className="w-8 h-8 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center text-[10px] font-bold text-on-surface-variant shadow-sm">+339</div>
            </div>
            <p className="text-xs text-on-surface-variant/80 font-medium leading-tight">
              Top-tier students from your cohort are participating right now.
            </p>
          </div>
        </article>

        {/* QUICK JOIN PANEL */}
        <article className="bg-surface-container-low rounded-[2.5rem] p-8 sm:p-10 border border-outline-variant/30 flex flex-col items-center justify-center text-center space-y-6 shadow-sm bg-white">
          <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center text-secondary border border-outline-variant/20 shadow-md">
            <span className="material-symbols-outlined text-[32px]">add_link</span>
          </div>
          <div className="space-y-1.5">
            <h3 className="font-headline text-base font-extrabold text-on-surface">Enter Class Code</h3>
            <p className="text-on-surface-variant text-[12px] leading-relaxed opacity-80 px-2 font-medium">
              Have a private invite? Enter your 6-digit session code to connect instantly.
            </p>
          </div>
          <div className="w-full max-w-xs space-y-4 pt-2">
            <input
              className="w-full bg-white text-center border-2 border-outline-variant/20 focus:ring-4 focus:ring-secondary/10 focus:border-secondary rounded-2xl py-4.5 font-mono tracking-[0.2em] text-lg text-on-surface placeholder:tracking-normal placeholder:opacity-40 transition-all font-bold"
              placeholder="VED-X42"
              value={classCode}
              onChange={(e) => setClassCode(e.target.value)}
              type="text"
            />
            <button
              onClick={handleConnect}
              className="w-full py-4 bg-secondary text-on-secondary font-extrabold text-xs rounded-2xl hover:brightness-105 active:scale-98 transition-all shadow-md shadow-secondary/10"
            >
              Connect to Room
            </button>
          </div>
        </article>
      </div>

      {/* Floating daily quest tracker badge */}
      <div className="fixed bottom-24 right-8 z-40 hidden sm:block">
        <div className="flex items-center gap-4 bg-white border border-primary/10 p-2.5 pr-8 rounded-full shadow-[0_20px_50px_-10px_rgba(0,139,229,0.25)] hover:scale-102 transition-all">
          <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-on-primary shadow-md">
            <span className="material-symbols-outlined text-[24px]">auto_awesome</span>
          </div>
          <div className="text-left">
            <p className="text-[9px] uppercase font-extrabold text-primary tracking-widest mb-0.5">
              Daily Goal
            </p>
            <p className="text-xs font-bold text-on-surface">
              Join 2 Live Classes <span className="text-on-surface-variant font-normal opacity-60">(1/2)</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}