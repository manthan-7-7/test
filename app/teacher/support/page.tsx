"use client";

import React, { useState } from "react";

export default function TeacherSupport() {
  const [success, setSuccess] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess("Support ticket created. An administrator will review your query shortly.");
    setTimeout(() => setSuccess(""), 3000);
  };

  return (
    <div className="space-y-12">
      <section className="mb-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-outline-variant/20 pb-6">
          <div>
            <h2 className="text-3xl font-extrabold text-on-surface font-headline tracking-tight">
              Support Center
            </h2>
            <p className="text-on-surface-variant text-sm mt-1.5 opacity-80">
              Submit help requests to the administrative console and track resolution progress.
            </p>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-12 gap-8">
        
        {/* Left Column: Create Support Ticket */}
        <div className="col-span-12 xl:col-span-6">
          <div className="light-card rounded-[2.5rem] bg-white border border-outline-variant/20 p-8 shadow-xl">
            <h3 className="font-headline text-base font-extrabold text-on-surface mb-6">Create Support Ticket</h3>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-on-surface-variant">Issue Category</label>
                <select className="w-full border border-slate-200 hover:border-slate-300 rounded-2xl p-4 text-xs font-semibold bg-white outline-none">
                  <option>Platform Technical Glitch</option>
                  <option>Student Roster Discrepancies</option>
                  <option>Payment &amp; Wallet Issues</option>
                  <option>Curriculum Scheduling Conflict</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-on-surface-variant">Detailed Description</label>
                <textarea
                  placeholder="Explain the issue in detail..."
                  rows={5}
                  className="w-full border border-slate-200 hover:border-slate-300 rounded-2xl p-4 text-xs font-semibold bg-white outline-none"
                  required
                />
              </div>

              {success && (
                <p className="text-green-600 text-xs font-bold">{success}</p>
              )}

              <button className="bg-primary hover:bg-primary/95 text-on-primary px-8 py-4.5 rounded-2xl font-bold text-xs shadow-lg shadow-primary/20 transition-all">
                Submit Support Request
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: FAQ / Quick help */}
        <div className="col-span-12 xl:col-span-6">
          <div className="glass-card rounded-[2.5rem] p-8 space-y-6">
            <h3 className="text-sm font-extrabold text-on-surface uppercase tracking-wider">Frequently Asked Questions</h3>
            <div className="space-y-4">
              <details className="p-4 rounded-xl border border-slate-200/50 bg-white/40 cursor-pointer">
                <summary className="text-xs font-bold text-on-surface">How do I export class student rosters?</summary>
                <p className="text-xs text-on-surface-variant/80 mt-2 leading-relaxed font-semibold pl-4">
                  Navigate to the &quot;Student Enrollment&quot; tab and click &quot;Download CSV&quot; inside the table actions menu.
                </p>
              </details>
              <details className="p-4 rounded-xl border border-slate-200/50 bg-white/40 cursor-pointer">
                <summary className="text-xs font-bold text-on-surface">Can I reschedule an active live classroom session?</summary>
                <p className="text-xs text-on-surface-variant/80 mt-2 leading-relaxed font-semibold pl-4">
                  Yes, you can edit or cancel active schedules directly inside the &quot;Classes Calendar&quot; view.
                </p>
              </details>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
