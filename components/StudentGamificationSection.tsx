"use client";

import React, { useState } from "react";

const achievements = [
  {
    title: "Top Performer",
    icon: "emoji_events",
    desc: "Rank in the top 5% of active classrooms",
    exp: "+500 VedaXP",
    unlocked: true,
  },
  {
    title: "Elite Streak",
    icon: "local_fire_department",
    desc: "Maintain a 14-day consistency streak",
    exp: "+1,000 VedaXP",
    unlocked: true,
  },
  {
    title: "Code Warrior",
    icon: "code",
    desc: "Complete 10 hands-on code labs successfully",
    exp: "+800 VedaXP",
    unlocked: true,
  },
  {
    title: "Quantum Sage",
    icon: "auto_awesome",
    desc: "Achieve 100% accuracy in quantum physics quiz",
    exp: "+1,200 VedaXP",
    unlocked: false,
  },
  {
    title: "Logic Master",
    icon: "psychology",
    desc: "Solve 5 consecutive algorithms under 10 minutes",
    exp: "+750 VedaXP",
    unlocked: false,
  },
];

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

      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-12 lg:col-span-4 space-y-8">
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

        <div className="col-span-12 lg:col-span-8">
          <div className="active-light-card rounded-[2.5rem] bg-white border border-primary/15 p-8 sm:p-10 shadow-xl min-h-[385px] flex flex-col justify-between">
            <div className="flex justify-between items-start gap-4">
              <div>
                <span className="text-[10px] text-primary font-extrabold tracking-widest uppercase mb-1 block">
                  Active Quest
                </span>
                <h3 className="font-headline text-xl sm:text-2xl font-extrabold text-on-surface">
                  Double Slit Logic Challenge
                </h3>
              </div>
              <span className="px-4 py-1.5 rounded-full bg-secondary/15 text-secondary text-[11px] font-extrabold uppercase tracking-wide">
                150 VedaXP Reward
              </span>
            </div>

            <div className="space-y-4 my-6">
              <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed font-medium">
                Complete today&apos;s 2 lattice diffraction simulation labs and submit the calculations to the virtual workspace.
              </p>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex items-center gap-3">
                <span className="material-symbols-outlined text-primary text-[20px]">
                  task_alt
                </span>
                <span className="text-xs text-on-surface-variant font-bold">
                  1 / 2 Simulation labs completed
                </span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-on-surface-variant">Quest Progress</span>
                <span className="text-primary">50% Completed</span>
              </div>
              <div className="h-2.5 w-full bg-surface-container rounded-full overflow-hidden">
                <div className="h-full bg-primary rounded-full w-[50%]"></div>
              </div>

              <div className="pt-2 flex gap-4">
                <button
                  disabled={claimed}
                  onClick={() => setClaimed(true)}
                  className={`px-8 py-3.5 rounded-2xl font-bold text-xs transition-all ${
                    claimed
                      ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                      : "bg-primary hover:bg-primary/95 text-on-primary shadow-lg shadow-primary/10"
                  }`}
                >
                  {claimed ? "Reward Claimed" : "Claim VedaXP Reward"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="space-y-6 pt-4">
        <h3 className="font-headline text-xl sm:text-2xl text-on-surface font-extrabold tracking-tight">
          Elite Badges &amp; Achievements
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {achievements.map((achievement) => (
            <div
              key={achievement.title}
              className={`p-6 rounded-3xl border flex items-start gap-4 transition-all duration-300 ${
                achievement.unlocked
                  ? "bg-white border-outline-variant/30 shadow-md hover:shadow-lg"
                  : "bg-slate-50/50 border-slate-200/50 opacity-60"
              }`}
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                  achievement.unlocked
                    ? "bg-primary/10 text-primary border border-primary/15"
                    : "bg-slate-200 text-slate-400"
                }`}
              >
                <span
                  className="material-symbols-outlined text-[24px]"
                  style={
                    achievement.unlocked
                      ? { fontVariationSettings: "'FILL' 1" }
                      : undefined
                  }
                >
                  {achievement.icon}
                </span>
              </div>

              <div className="space-y-1.5 min-w-0">
                <div className="flex items-center gap-2 justify-between">
                  <h4 className="font-bold text-sm text-on-surface truncate">
                    {achievement.title}
                  </h4>
                  <span className="text-[9px] font-extrabold text-secondary tracking-wide shrink-0">
                    {achievement.exp}
                  </span>
                </div>
                <p className="text-xs text-on-surface-variant/80 font-medium leading-relaxed">
                  {achievement.desc}
                </p>
                <div className="pt-1">
                  <span
                    className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md ${
                      achievement.unlocked
                        ? "bg-emerald-50 text-emerald-600"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {achievement.unlocked ? "UNLOCKED" : "LOCKED"}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </section>
  );
}
