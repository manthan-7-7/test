"use client";

import React from "react";

export default function TeacherAIDiagnostics() {
  const diagnostics = [
    { concept: "Lattice Diffraction Angles", confusionIndex: "Low (12%)", status: "Concept Mastered", rating: "bg-emerald-500" },
    { concept: "De Broglie Wave Equation", confusionIndex: "High (64%)", status: "Needs Review", rating: "bg-error" },
    { concept: " photo-electric work function", confusionIndex: "Medium (42%)", status: "Stable Progress", rating: "bg-secondary" },
    { concept: "Quantum Lattice Cryptography", confusionIndex: "High (72%)", status: "Immediate Attention", rating: "bg-error" }
  ];

  return (
    <div className="space-y-12">
      <section className="mb-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-outline-variant/20 pb-6">
          <div>
            <h2 className="text-3xl font-extrabold text-on-surface font-headline tracking-tight">
              AI Cohort Diagnostics
            </h2>
            <p className="text-on-surface-variant text-sm mt-1.5 opacity-80">
              AI-driven diagnostic maps showcasing topic confusion scores and student focus hotspots.
            </p>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-12 gap-8">
        
        {/* Left Column: Concept confusion log */}
        <div className="col-span-12 xl:col-span-8">
          <div className="light-card rounded-[2.5rem] bg-white border border-outline-variant/20 shadow-xl p-8 space-y-6">
            <h3 className="font-headline text-base font-extrabold text-on-surface">Curriculum Knowledge Index</h3>
            
            <div className="space-y-4">
              {diagnostics.map((diag, idx) => (
                <div key={idx} className="p-5 rounded-2xl border border-slate-100 flex flex-wrap items-center justify-between gap-4 hover:shadow-md transition-shadow bg-white">
                  <div className="flex items-center gap-4">
                    <div className={`w-3 h-12 rounded-full ${diag.rating} shrink-0`} />
                    <div>
                      <h4 className="font-bold text-sm text-on-surface">{diag.concept}</h4>
                      <p className="text-[10px] text-on-surface-variant font-medium mt-0.5 opacity-70">
                        Cohort Confusion Index: {diag.confusionIndex}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <span className="text-[10px] font-extrabold uppercase text-slate-500 bg-slate-100 px-2.5 py-1 rounded-md border border-slate-200">
                      {diag.status}
                    </span>
                    <button className="px-5 py-2 bg-primary/5 hover:bg-primary/10 text-primary font-bold rounded-xl text-xs">
                      Generate Lesson Prep
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: AI Suggestion panel */}
        <div className="col-span-12 xl:col-span-4">
          <div className="p-8 rounded-[2.5rem] bg-gradient-to-tr from-secondary/5 to-primary/5 border border-primary/15 space-y-6 shadow-xl h-full flex flex-col justify-between min-h-[300px]">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-secondary text-[28px]">auto_awesome</span>
                <h4 className="font-headline text-xs font-extrabold uppercase text-secondary tracking-wider">AI Teaching Assistant</h4>
              </div>
              <p className="text-xs text-on-surface-variant leading-relaxed font-semibold">
                The cohort shows high confusion (72%) with Quantum Lattice Cryptography. AI suggests generating a 15-minute vector quiz to identify specific pain points.
              </p>
            </div>
            
            <button className="w-full py-4.5 bg-secondary text-on-secondary font-bold rounded-2xl text-xs hover:brightness-105 shadow-md shadow-secondary/10 transition-all flex items-center justify-center gap-2">
              <span className="material-symbols-outlined text-[16px]">quiz</span>
              <span>Generate Quiz Now</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
