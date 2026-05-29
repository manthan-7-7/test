"use client";

import React from "react";

export default function AdminStudentProgress() {
  const progress = [
    { name: "Alex Mercer", path: "Web3 Architecture", step: "Step 4 of 12", completed: "45%", xp: "12,450 XP" },
    { name: "Sarah Jenkins", path: "Data Science Elective", step: "Step 8 of 12", completed: "65%", xp: "42,800 XP" },
    { name: "Mike Thorne", path: "Quantum Physics Labs", step: "Step 3 of 10", completed: "30%", xp: "39,500 XP" }
  ];

  return (
    <div className="space-y-12">
      <section className="mb-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-outline-variant/20 pb-6">
          <div>
            <h2 className="text-3xl font-extrabold text-on-surface font-headline tracking-tight">
              Student Progress Report
            </h2>
            <p className="text-on-surface-variant text-sm mt-1.5 opacity-80">
              Audit active scholar mastery path progression details, XP stats, and syllabus completion.
            </p>
          </div>
        </div>
      </section>

      <div className="light-card rounded-[2.5rem] bg-white border border-outline-variant/20 shadow-xl overflow-hidden">
        <div className="p-8 border-b border-slate-50 flex justify-between items-center">
          <h3 className="font-headline text-base font-extrabold text-on-surface">Scholar Syllabus Progression</h3>
          <span className="text-xs font-bold text-slate-500">Active Terms: 2026-2027</span>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 text-xs font-bold text-slate-500 uppercase">
                <th className="p-6">Scholar name</th>
                <th className="p-6">Active Path</th>
                <th className="p-6">Milestone Step</th>
                <th className="p-6">Syllabus Completion</th>
                <th className="p-6">Mastery Score</th>
                <th className="p-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {progress.map((item, idx) => (
                <tr key={idx} className="border-b border-slate-100 text-xs font-semibold text-slate-700 hover:bg-slate-50/55 transition-colors">
                  <td className="p-6 font-bold text-on-surface">{item.name}</td>
                  <td className="p-6">{item.path}</td>
                  <td className="p-6">{item.step}</td>
                  <td className="p-6">
                    <div className="flex items-center gap-3">
                      <div className="h-2 w-20 bg-slate-100 rounded-full overflow-hidden shrink-0">
                        <div className="h-full bg-primary" style={{ width: item.completed }} />
                      </div>
                      <span className="font-bold">{item.completed}</span>
                    </div>
                  </td>
                  <td className="p-6 font-mono font-bold text-secondary">{item.xp}</td>
                  <td className="p-6 text-right">
                    <button className="px-4 py-2 bg-slate-50 hover:bg-slate-100 rounded-xl font-bold border border-slate-200">
                      View Syllabus Map
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
