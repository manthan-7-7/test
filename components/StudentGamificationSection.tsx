"use client";

import React, { useState } from "react";



type StudentGamificationSectionProps = {
  sectionId?: string;
};

export default function StudentGamificationSection({
  sectionId,
}: StudentGamificationSectionProps) {
  const [claimed, setClaimed] = useState(false);

  return (
    <section id={sectionId} className="space-y-12 scroll-mt-36">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-100 pb-6">
        <div className="space-y-3">
          <span className="inline-flex items-center gap-2.5 px-3 py-1 bg-secondary/15 text-secondary text-[10px] font-extrabold uppercase tracking-wider rounded-full">
            Dashboard Rewards
          </span>
          <div className="space-y-2">
            <h2 className="font-headline text-3xl sm:text-4xl text-on-surface font-extrabold tracking-tight">
              Scholar Rewards Hub
            </h2>
            <p className="max-w-3xl text-sm sm:text-base text-on-surface-variant leading-relaxed opacity-85">
              Your streaks, quests, milestones, and badge unlocks now live inside the dashboard so progress stays visible while you study.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 bg-primary/5 px-5 py-3 rounded-2xl border border-primary/10 self-start md:self-auto shadow-sm">
          <span
            className="material-symbols-outlined text-primary text-xl"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            stars
          </span>
          <span className="font-extrabold text-on-surface text-sm sm:text-base">
            Level 42 Mastery
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="light-card rounded-[2.5rem] bg-white border border-outline-variant/20 p-8 shadow-md flex flex-col justify-between min-h-[180px]">
          <div>
            <p className="text-[10px] text-on-surface-variant uppercase font-extrabold tracking-widest opacity-60">
              Total VedaXP
            </p>
            <h3 className="text-4xl sm:text-5xl font-extrabold text-primary mt-2 font-mono">
              12,450
            </h3>
          </div>
          <div className="mt-4 flex justify-between items-center text-xs font-bold text-on-surface-variant">
            <span>Rank Status</span>
            <span className="text-primary bg-primary/5 px-3 py-1 rounded-full border border-primary/10">
              Top 2% Globally
            </span>
          </div>
        </div>

        <div className="light-card rounded-[2.5rem] bg-white border border-outline-variant/20 p-8 shadow-md flex flex-col justify-between min-h-[180px]">
          <div>
            <p className="text-[10px] text-on-surface-variant uppercase font-extrabold tracking-widest opacity-60">
              Consistency Streak
            </p>
            <h3 className="text-4xl sm:text-5xl font-extrabold text-error mt-2 font-mono flex items-center gap-2">
              14 Days
              <span
                className="material-symbols-outlined text-3xl"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                local_fire_department
              </span>
            </h3>
          </div>
          <div className="mt-4 flex justify-between items-center text-xs font-bold text-on-surface-variant">
            <span>Next reward in</span>
            <span className="text-error font-extrabold">2 Days</span>
          </div>
        </div>
      </div>


    </section>
  );
}
