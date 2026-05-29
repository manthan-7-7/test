"use client";

import React, { useState } from "react";

export default function TeacherScheduleClass() {
  const [success, setSuccess] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess("Live lecture session scheduled and cohort calendar updated successfully!");
    setTimeout(() => setSuccess(""), 3000);
  };

  return (
    <div className="space-y-12">
      <section className="mb-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-outline-variant/20 pb-6">
          <div>
            <h2 className="text-3xl font-extrabold text-on-surface font-headline tracking-tight">
              Live Class Scheduler
            </h2>
            <p className="text-on-surface-variant text-sm mt-1.5 opacity-80">
              Schedule new lectures, workshops, or exam preparation slots to student calendars.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-3xl">
        <div className="light-card rounded-[2.5rem] bg-white border border-outline-variant/20 shadow-xl p-8 sm:p-10">
          <h3 className="font-headline text-lg font-extrabold text-on-surface mb-8">Lecture Parameters</h3>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-on-surface-variant">Class Subject / Topic</label>
                <input
                  type="text"
                  placeholder="e.g., Lattice Diffraction Lab Analysis"
                  className="w-full border border-slate-200 hover:border-slate-300 rounded-2xl p-4 text-xs font-semibold bg-white"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-on-surface-variant">Instructor Role</label>
                <input
                  type="text"
                  defaultValue="Dr. Elena Vance"
                  className="w-full border border-slate-200 hover:border-slate-300 rounded-2xl p-4 text-xs font-semibold bg-slate-50 text-slate-400 cursor-not-allowed"
                  disabled
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-on-surface-variant">Date of Session</label>
                <input
                  type="date"
                  className="w-full border border-slate-200 hover:border-slate-300 rounded-2xl p-4 text-xs font-semibold bg-white text-slate-500"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-on-surface-variant">Start Time</label>
                  <input
                    type="time"
                    className="w-full border border-slate-200 hover:border-slate-300 rounded-2xl p-4 text-xs font-semibold bg-white text-slate-500"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-on-surface-variant">End Time</label>
                  <input
                    type="time"
                    className="w-full border border-slate-200 hover:border-slate-300 rounded-2xl p-4 text-xs font-semibold bg-white text-slate-500"
                    required
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-on-surface-variant">Cohort Target</label>
                <select className="w-full border border-slate-200 hover:border-slate-300 rounded-2xl p-4 text-xs font-semibold bg-white outline-none">
                  <option>Grade 11 - STEM A</option>
                  <option>Grade 11 - STEM B</option>
                  <option>Grade 12 - Quantum Advanced</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-on-surface-variant">Max Attendance Limit</label>
                <input
                  type="number"
                  defaultValue="60"
                  className="w-full border border-slate-200 hover:border-slate-300 rounded-2xl p-4 text-xs font-semibold bg-white"
                  required
                />
              </div>
            </div>

            {success && (
              <p className="text-green-600 text-xs font-bold px-1">{success}</p>
            )}

            <div className="pt-4 border-t border-slate-50 flex gap-4">
              <button className="bg-primary hover:bg-primary/95 text-on-primary px-8 py-4 rounded-2xl font-bold text-xs shadow-lg shadow-primary/20 squishy-button transition-all">
                Publish Class to Calendar
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
