"use client";

import React, { useState } from "react";

export default function TeacherAssignments() {
  const [success, setSuccess] = useState("");
  const assignments = [
    { title: "Double-Slit Diffraction Patterns", cohort: "STEM A", submitted: "38/42", status: "Evaluation Required" },
    { title: "Photoelectric Work-Function Calculations", cohort: "STEM B", submitted: "35/40", status: "Grades Released" },
    { title: "Quantum Lattice Cryptography Basics", cohort: "Grade 12", submitted: "50/52", status: "Evaluation Required" }
  ];

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess("New student homework assignment issued successfully!");
    setTimeout(() => setSuccess(""), 3000);
  };

  return (
    <div className="space-y-12">
      <section className="mb-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-outline-variant/20 pb-6">
          <div>
            <h2 className="text-3xl font-extrabold text-on-surface font-headline tracking-tight">
              Assignments &amp; Quizzes
            </h2>
            <p className="text-on-surface-variant text-sm mt-1.5 opacity-80">
              Create, distribute, and grade assignments across active scholar classes.
            </p>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-12 gap-8">
        
        {/* Left Column: Create assignment */}
        <div className="col-span-12 xl:col-span-4">
          <div className="glass-card rounded-[2.5rem] p-8 space-y-6">
            <h3 className="text-sm font-extrabold text-on-surface uppercase tracking-wider">Issue Assignment</h3>
            
            <form onSubmit={handleCreate} className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-on-surface-variant">Assignment Title</label>
                <input
                  type="text"
                  placeholder="e.g., Lattice Diffraction Analysis"
                  className="w-full border border-slate-200 hover:border-slate-300 rounded-2xl p-4 text-xs font-semibold bg-white"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-on-surface-variant">Syllabus Topic</label>
                <select className="w-full border border-slate-200 hover:border-slate-300 rounded-2xl p-4 text-xs font-semibold bg-white outline-none">
                  <option>Quantum Mechanics</option>
                  <option>Neural Cryptography</option>
                  <option>SaaS UX Strategy</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-on-surface-variant">Due Date</label>
                <input
                  type="date"
                  className="w-full border border-slate-200 hover:border-slate-300 rounded-2xl p-4 text-xs font-semibold bg-white text-slate-500"
                  required
                />
              </div>

              {success && (
                <p className="text-green-600 text-xs font-bold">{success}</p>
              )}

              <button className="w-full py-4 bg-primary text-on-primary font-bold rounded-2xl text-xs hover:brightness-105 shadow-md shadow-primary/10">
                Issue to Student Cohorts
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: Submission logs */}
        <div className="col-span-12 xl:col-span-8">
          <div className="light-card rounded-[2.5rem] bg-white border border-outline-variant/20 shadow-xl p-8 space-y-6">
            <h3 className="font-headline text-base font-extrabold text-on-surface">Assignment Submission Roster</h3>
            
            <div className="space-y-4">
              {assignments.map((item, idx) => (
                <div key={idx} className="p-5 rounded-2xl border border-slate-100 flex flex-wrap items-center justify-between gap-4 hover:shadow-md transition-shadow bg-white">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[20px]">assignment</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-on-surface">{item.title}</h4>
                      <p className="text-[10px] text-on-surface-variant font-medium mt-0.5 opacity-70">
                        Cohort: {item.cohort} • Submitted: {item.submitted}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <span className={`text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-md border ${
                      item.status === "Grades Released" ? "bg-emerald-50 text-emerald-600 border-emerald-100" : "bg-amber-50 text-amber-600 border-amber-100"
                    }`}>
                      {item.status}
                    </span>
                    <button className="px-5 py-2 bg-primary/5 hover:bg-primary/10 text-primary font-bold rounded-xl text-xs">
                      Evaluate
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
