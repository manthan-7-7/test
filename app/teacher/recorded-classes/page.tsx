"use client";

import React from "react";

export default function TeacherRecordedClasses() {
  const recordings = [
    { title: "Introduction to Double-Slit Lattices", date: "May 25, 2026", duration: "1h 12m", cohort: "STEM A", views: "48 views" },
    { title: "Photoelectric Work-Function Advanced Seminar", date: "May 22, 2026", duration: "1h 45m", cohort: "STEM B", views: "36 views" },
    { title: "Understanding Merkle Trees in Web3", date: "May 18, 2026", duration: "58m", cohort: "Grade 12", views: "52 views" }
  ];

  return (
    <div className="space-y-12">
      <section className="mb-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-outline-variant/20 pb-6">
          <div>
            <h2 className="text-3xl font-extrabold text-on-surface font-headline tracking-tight">
              Recorded Lecture Database
            </h2>
            <p className="text-on-surface-variant text-sm mt-1.5 opacity-80">
              Access the cloud archive of all previously conducted live streams and workshops.
            </p>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {recordings.map((item, idx) => (
          <div
            key={idx}
            className="light-card rounded-[2.5rem] overflow-hidden flex flex-col bg-white border border-outline-variant/20 shadow-xl group cursor-pointer"
          >
            <div className="h-44 bg-slate-900 flex items-center justify-center relative">
              <span className="material-symbols-outlined text-white text-5xl opacity-80 group-hover:scale-110 transition-transform">
                play_circle
              </span>
              <div className="absolute bottom-4 right-4 bg-black/60 px-3 py-1 rounded-md text-[10px] text-white font-mono">
                {item.duration}
              </div>
            </div>
            
            <div className="p-6 space-y-4 flex-grow flex flex-col justify-between">
              <div>
                <h3 className="font-headline text-sm font-extrabold text-on-surface leading-snug group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-[10px] text-on-surface-variant/80 font-bold mt-1">
                  Published: {item.date} • {item.cohort}
                </p>
              </div>
              
              <div className="flex justify-between items-center text-[10px] font-bold text-slate-500 pt-4 border-t border-slate-50">
                <span>{item.views}</span>
                <span className="text-primary hover:underline">Download MP4</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
