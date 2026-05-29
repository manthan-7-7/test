"use client";

import React, { useState } from "react";

export default function TeacherSettings() {
  const [success, setSuccess] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess("Teacher settings and credentials updated successfully!");
    setTimeout(() => setSuccess(""), 3000);
  };

  return (
    <div className="space-y-12">
      <section className="mb-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-outline-variant/20 pb-6">
          <div>
            <h2 className="text-3xl font-extrabold text-on-surface font-headline tracking-tight">
              Console Settings
            </h2>
            <p className="text-on-surface-variant text-sm mt-1.5 opacity-80">
              Configure system alerts, class credentials, and database security profiles.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-3xl">
        <div className="light-card rounded-[2.5rem] bg-white border border-outline-variant/20 shadow-xl p-8 sm:p-10">
          <h3 className="font-headline text-lg font-extrabold text-on-surface mb-8">Security &amp; Profile</h3>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-on-surface-variant">Instructor Full Name</label>
                <input
                  type="text"
                  defaultValue="Dr. Elena Vance"
                  className="w-full border border-slate-200 hover:border-slate-300 rounded-2xl p-4 text-xs font-semibold bg-white"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-on-surface-variant">Primary Email</label>
                <input
                  type="email"
                  defaultValue="elena.vance@vedaleo.edu"
                  className="w-full border border-slate-200 hover:border-slate-300 rounded-2xl p-4 text-xs font-semibold bg-slate-50 text-slate-400 cursor-not-allowed"
                  disabled
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-on-surface-variant">Subject Specialization</label>
                <input
                  type="text"
                  defaultValue="Mathematics &amp; Science"
                  className="w-full border border-slate-200 hover:border-slate-300 rounded-2xl p-4 text-xs font-semibold bg-white"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-on-surface-variant">Notification Alert Style</label>
                <select className="w-full border border-slate-200 hover:border-slate-300 rounded-2xl p-4 text-xs font-semibold bg-white outline-none">
                  <option>Email Digests Only</option>
                  <option>Browser Desktop Alerts</option>
                  <option>AI Companion Glow Alerts</option>
                </select>
              </div>
            </div>

            {success && (
              <p className="text-green-600 text-xs font-bold px-1">{success}</p>
            )}

            <div className="pt-4 border-t border-slate-50 flex gap-4">
              <button className="bg-primary hover:bg-primary/95 text-on-primary px-8 py-4.5 rounded-2xl font-bold text-xs shadow-lg shadow-primary/20 squishy-button transition-all">
                Save System Config
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
