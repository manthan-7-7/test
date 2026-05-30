"use client";

import React, { useState, useEffect } from "react";

export default function TeacherCalendar() {
  const [events, setEvents] = useState<any[]>([]);

  useEffect(() => {
    const loadEvents = () => {
      const stored = localStorage.getItem("scheduledClasses");
      if (stored) {
        const classesList = JSON.parse(stored);
        const mappedEvents = classesList.map((cls: any) => ({
          title: cls.title,
          time: cls.startTime,
          type: "Lecture",
          cohort: cls.cohort.replace("Grade 11 - ", "").replace("Grade 12 - ", "")
        }));
        setEvents(mappedEvents);
      } else {
        setEvents([
          { title: "Quantum Physics Labs", time: "10:00 AM", type: "Lecture", cohort: "STEM A" },
          { title: "Double-Slit Diffraction Quiz", time: "02:00 PM", type: "Exam", cohort: "STEM B" },
          { title: "Neural Networks Seminar", time: "04:30 PM", type: "Workshop", cohort: "Grade 12" }
        ]);
      }
    };

    loadEvents();

    const handleStorage = (e: StorageEvent) => {
      if (e.key === "scheduledClasses") {
        const classesList = JSON.parse(e.newValue || "[]");
        const mappedEvents = classesList.map((cls: any) => ({
          title: cls.title,
          time: cls.startTime,
          type: "Lecture",
          cohort: cls.cohort.replace("Grade 11 - ", "").replace("Grade 12 - ", "")
        }));
        setEvents(mappedEvents);
      }
    };
    window.addEventListener("storage", handleStorage);

    const interval = setInterval(() => {
      const stored = localStorage.getItem("scheduledClasses");
      if (stored) {
        const classesList = JSON.parse(stored);
        const mappedEvents = classesList.map((cls: any) => ({
          title: cls.title,
          time: cls.startTime,
          type: "Lecture",
          cohort: cls.cohort.replace("Grade 11 - ", "").replace("Grade 12 - ", "")
        }));
        setEvents(mappedEvents);
      }
    }, 1500);

    return () => {
      window.removeEventListener("storage", handleStorage);
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="space-y-12">
      <section className="mb-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-outline-variant/20 pb-6">
          <div>
            <h2 className="text-3xl font-extrabold text-on-surface font-headline tracking-tight">
              Classes Calendar
            </h2>
            <p className="text-on-surface-variant text-sm mt-1.5 opacity-80">
              Track active, pending, and completed live lecture schedules across grade terms.
            </p>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-12 gap-8">
        
        {/* Left Column: Calendar grid placeholder */}
        <div className="col-span-12 xl:col-span-8">
          <div className="light-card rounded-[2.5rem] bg-white border border-outline-variant/20 shadow-xl p-8 space-y-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-headline text-base font-extrabold text-on-surface">May 2026</h3>
              <div className="flex gap-2">
                <button className="p-2 border border-slate-200 rounded-lg text-slate-500 hover:bg-slate-50">
                  <span className="material-symbols-outlined text-[16px]">chevron_left</span>
                </button>
                <button className="p-2 border border-slate-200 rounded-lg text-slate-500 hover:bg-slate-50">
                  <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                </button>
              </div>
            </div>

            {/* Calendar days grid */}
            <div className="grid grid-cols-7 gap-2 text-center text-xs font-bold text-slate-500 uppercase pb-4 border-b border-slate-100">
              <span>Sun</span><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span>
            </div>
            
            <div className="grid grid-cols-7 gap-2 h-80 text-xs font-semibold text-slate-800">
              {Array.from({ length: 31 }, (_, i) => {
                const day = i + 1;
                const hasEvent = day === 29 || day === 30;
                return (
                  <div
                    key={i}
                    className={`p-3 rounded-2xl flex flex-col justify-between items-center cursor-pointer border hover:border-primary/20 ${
                      hasEvent ? "bg-primary/[0.03] border-primary/20 font-bold" : "bg-white border-transparent"
                    }`}
                  >
                    <span>{day}</span>
                    {hasEvent && (
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Day details list */}
        <div className="col-span-12 xl:col-span-4">
          <div className="glass-card rounded-[2.5rem] p-8 space-y-8">
            <h3 className="text-sm font-extrabold text-on-surface uppercase tracking-wider">Today&apos;s Lectures</h3>
            
            <div className="space-y-4">
              {events.map((evt, idx) => (
                <div key={idx} className="p-4 rounded-xl border border-slate-105 bg-slate-50/50 space-y-2">
                  <div className="flex justify-between items-center text-[10px] font-extrabold">
                    <span className="text-primary bg-primary/10 px-2 py-0.5 rounded-md">{evt.type}</span>
                    <span className="text-slate-500">{evt.time}</span>
                  </div>
                  <h4 className="font-bold text-xs text-on-surface leading-tight">{evt.title}</h4>
                  <p className="text-[10px] text-on-surface-variant/80 font-bold">Cohort: {evt.cohort}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
