"use client";

import React, { useState } from "react";

export default function AdminProfile() {
  const [success, setSuccess] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess("Administrative settings updated successfully!");
    setTimeout(() => setSuccess(""), 3000);
  };

  return (
    <div className="space-y-12">
      <section className="mb-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-outline-variant/20 pb-6">
          <div>
            <h2 className="text-3xl font-extrabold text-on-surface font-headline tracking-tight">
              Admin Profile Settings
            </h2>
            <p className="text-on-surface-variant text-sm mt-1.5 opacity-80">
              Configure executive system security tokens, platform passwords, and audit configurations.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-3xl">
        <div className="light-card rounded-[2.5rem] bg-white border border-outline-variant/20 shadow-xl p-8 sm:p-10">
          <h3 className="font-headline text-lg font-extrabold text-on-surface mb-8">Executive Security</h3>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-on-surface-variant">Administrator Nickname</label>
                <input
                  type="text"
                  defaultValue="Progyadipta"
                  className="w-full border border-slate-200 hover:border-slate-300 rounded-2xl p-4 text-xs font-semibold bg-white"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-on-surface-variant">Primary Admin Email</label>
                <input
                  type="email"
                  defaultValue="progyadipta@vedaleo.edu"
                  className="w-full border border-slate-200 hover:border-slate-300 rounded-2xl p-4 text-xs font-semibold bg-slate-50 text-slate-400 cursor-not-allowed"
                  disabled
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-on-surface-variant">Console Access Mode</label>
              <select className="w-full border border-slate-200 hover:border-slate-300 rounded-2xl p-4 text-xs font-semibold bg-white outline-none">
                <option>Full Access Console</option>
                <option>Read-Only Analytics Mode</option>
                <option>Multi-Sig Approval Mode</option>
              </select>
            </div>

            {success && (
              <p className="text-green-600 text-xs font-bold px-1">{success}</p>
            )}

            <div className="pt-4 border-t border-slate-50 flex gap-4">
              <button className="bg-primary hover:bg-primary/95 text-on-primary px-8 py-4.5 rounded-2xl font-bold text-xs shadow-lg shadow-primary/20 squishy-button transition-all">
                Save Console Security
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
