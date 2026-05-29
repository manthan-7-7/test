"use client";

import React from "react";
import { useRouter } from "next/navigation";

export default function StudentLearningPath() {
  const router = useRouter();

  const steps = [
    { num: 1, title: "Fundamentals of Logic", desc: "Boolean algebra, basic gates, and truth tables", status: "completed" },
    { num: 2, title: "Lattice-Based Diffraction", desc: "Double slit parameters and wave intensity diffraction", status: "completed" },
    { num: 3, title: "Web3 Cryptography Structures", desc: "Hash chains, Merkle trees, and cryptographic proofs", status: "in_progress" },
    { num: 4, title: "Neural Encryption Networks", desc: "High-order quantum lattices and advanced encryption algorithms", status: "locked" },
    { num: 5, title: "Advanced Quantum Computing", desc: "Superposition, quantum states, and Shor's factorization", status: "locked" }
  ];

  return (
    <div className="space-y-12">
      {/* Header and Path Progress */}
      <section className="mb-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-100 pb-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3.5 py-1 bg-primary/10 text-primary text-[10px] font-extrabold uppercase tracking-widest rounded-full">
                Active Syllabus
              </span>
            </div>
            <h2 className="font-headline text-3xl sm:text-4xl text-on-surface font-extrabold tracking-tight">
              UX/UI &amp; Tech Mastery Path
            </h2>
          </div>
          
          <div className="flex items-center gap-3 bg-secondary/5 px-5 py-3 rounded-2xl border border-secondary/10 self-start md:self-auto shadow-sm">
            <span className="material-symbols-outlined text-secondary text-xl">map</span>
            <span className="font-extrabold text-on-surface text-sm sm:text-base">Step 3 of 12 Milestones</span>
          </div>
        </div>
      </section>

      {/* Path Roadmap split */}
      <div className="grid grid-cols-12 gap-8">
        
        {/* Left Column: Visual Step Roadmap */}
        <div className="col-span-12 xl:col-span-8 space-y-8">
          <div className="light-card rounded-[2.5rem] bg-white border border-outline-variant/20 p-8 sm:p-10 shadow-xl space-y-10">
            <h3 className="font-headline text-lg font-extrabold text-on-surface">Academic Milestone Roadmap</h3>
            
            <div className="relative pl-8 space-y-10 border-l-2 border-slate-100 ml-4 py-2">
              {steps.map((step) => {
                const isCompleted = step.status === "completed";
                const isInProgress = step.status === "in_progress";
                return (
                  <div key={step.num} className="relative group">
                    {/* Visual node indicator */}
                    <div className={`absolute -left-[45px] top-1 w-7 h-7 rounded-full border-4 border-white flex items-center justify-center shadow-md transition-all ${
                      isCompleted ? "bg-[#10b981] scale-110" :
                      isInProgress ? "bg-primary scale-110 ring-4 ring-primary/10" :
                      "bg-slate-350"
                    }`}>
                      {isCompleted && (
                        <span className="material-symbols-outlined text-white text-[12px] font-bold">check</span>
                      )}
                    </div>

                    <div className={`p-6 rounded-2xl border transition-all duration-300 ${
                      isCompleted ? "bg-white border-outline-variant/20 hover:border-slate-300" :
                      isInProgress ? "bg-primary/[0.01] border-primary/25 shadow-lg shadow-primary/5 hover:border-primary/40" :
                      "bg-slate-50/50 border-slate-150 opacity-60"
                    }`}>
                      <div className="flex flex-wrap items-center gap-3 justify-between mb-2">
                        <h4 className="font-bold text-sm sm:text-base text-on-surface">
                          Step {step.num}: {step.title}
                        </h4>
                        <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md tracking-wider ${
                          isCompleted ? "bg-[#10b981]/15 text-[#047857]" :
                          isInProgress ? "bg-primary/15 text-primary animate-pulse" :
                          "bg-slate-150 text-slate-400"
                        }`}>
                          {step.status.replace("_", " ")}
                        </span>
                      </div>
                      
                      <p className="text-xs sm:text-sm text-on-surface-variant font-medium opacity-80 leading-relaxed">
                        {step.desc}
                      </p>
                      
                      {isInProgress && (
                        <div className="mt-4 pt-4 border-t border-slate-100 flex gap-4">
                          <button
                            onClick={() => router.push("/student/subjects")}
                            className="bg-primary hover:bg-primary/95 text-on-primary px-6 py-2.5 rounded-xl font-bold text-[10px] uppercase tracking-wider shadow-sm transition-all"
                          >
                            Resume Lesson
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Mini stats & Syllabus progress */}
        <div className="col-span-12 xl:col-span-4 space-y-8">
          {/* Circular overall course syllabus progress bento */}
          <div className="light-card rounded-[2.5rem] bg-white border border-outline-variant/20 p-8 shadow-xl flex flex-col justify-between min-h-[300px]">
            <div>
              <h3 className="font-headline text-base font-extrabold text-on-surface mb-6">Mastery Progress</h3>
              <div className="relative w-40 h-40 mx-auto flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  <circle className="text-surface-container" cx="80" cy="80" fill="transparent" r="68" stroke="currentColor" strokeWidth="8"></circle>
                  <circle className="text-primary" cx="80" cy="80" fill="transparent" r="68" stroke="currentColor" stroke-dasharray="427" stroke-dashoffset="234" stroke-linecap="round" strokeWidth="8"></circle>
                </svg>
                <div className="absolute flex flex-col items-center justify-center">
                  <span className="font-headline text-3xl font-extrabold text-on-surface">45%</span>
                  <span className="text-[9px] font-bold text-on-surface-variant uppercase tracking-wider mt-1">Syllabus Complete</span>
                </div>
              </div>
            </div>
            
            <div className="mt-6 flex justify-between items-center text-xs font-bold text-on-surface-variant pt-4 border-t border-slate-50">
              <span>Overall Rating</span>
              <span className="text-primary font-extrabold">Excellent Progress</span>
            </div>
          </div>

          {/* AI Advisor Promotion */}
          <div className="p-6 rounded-[2rem] bg-gradient-to-tr from-secondary/5 to-primary/5 border border-primary/10 space-y-4 shadow-md">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-secondary text-[24px]">auto_awesome</span>
              <h4 className="font-headline text-xs font-extrabold uppercase text-secondary tracking-wider">AI Path Recommendation</h4>
            </div>
            <p className="text-xs text-on-surface-variant leading-relaxed font-medium">
              Based on your top score in Boolean Gate fundamentals, the AI recommends taking the Quantum Encryption elective to maximize your future career value.
            </p>
            <button className="bg-secondary hover:brightness-105 text-on-secondary px-5 py-2.5 rounded-xl font-bold text-[10px] uppercase tracking-wider transition-all">
              Add Quantum Elective
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}