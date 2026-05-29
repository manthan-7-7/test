"use client";

import React, { useState } from "react";

export default function StudentSettings() {
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMsg("Scholar profile settings updated successfully!");
    setTimeout(() => setSuccessMsg(""), 3000);
  };

  return (
    <div className="space-y-12">
      {/* Header and Quick Stats */}
      <section className="mb-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-100 pb-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3.5 py-1 bg-primary/10 text-primary text-[10px] font-extrabold uppercase tracking-widest rounded-full">
                My Profile
              </span>
            </div>
            <h2 className="font-headline text-3xl sm:text-4xl text-on-surface font-extrabold tracking-tight">
              Elite Scholar Profile
            </h2>
          </div>
        </div>
      </section>

      {/* Settings Grid */}
      <div className="grid grid-cols-12 gap-8">
        
        {/* Left Column: Form Settings */}
        <div className="col-span-12 xl:col-span-8">
          <div className="light-card rounded-[2.5rem] bg-white border border-outline-variant/20 p-8 sm:p-10 shadow-xl">
            <h3 className="font-headline text-lg font-extrabold text-on-surface mb-8">Personal Information</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-on-surface-variant">Full Name</label>
                  <input
                    type="text"
                    defaultValue="Alex Mercer"
                    className="w-full border border-slate-200 hover:border-slate-300 bg-slate-50/20 focus:bg-white rounded-2xl p-4 text-xs font-semibold"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-on-surface-variant">Date of Birth</label>
                  <input
                    type="date"
                    defaultValue="2008-05-15"
                    className="w-full border border-slate-200 hover:border-slate-300 bg-slate-50/20 focus:bg-white rounded-2xl p-4 text-xs font-semibold text-slate-500"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-on-surface-variant">Class / Grade</label>
                  <input
                    type="text"
                    defaultValue="Grade 11 - Advanced STEM"
                    className="w-full border border-slate-200 hover:border-slate-300 bg-slate-50/20 focus:bg-white rounded-2xl p-4 text-xs font-semibold"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-on-surface-variant">Country</label>
                  <select
                    className="w-full border border-slate-200 hover:border-slate-300 bg-slate-50/20 focus:bg-white rounded-2xl p-4 text-xs font-semibold outline-none"
                    required
                    defaultValue="India"
                  >
                    <option value="India">India</option>
                    <option value="USA">USA</option>
                    <option value="UK">UK</option>
                    <option value="Canada">Canada</option>
                    <option value="Australia">Australia</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-on-surface-variant">Address</label>
                <input
                  type="text"
                  defaultValue="24 Baker Street, Sector 5, Kolkata"
                  className="w-full border border-slate-200 hover:border-slate-300 bg-slate-50/20 focus:bg-white rounded-2xl p-4 text-xs font-semibold"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-on-surface-variant">Phone Number</label>
                  <input
                    type="tel"
                    defaultValue="+91 98765 43210"
                    className="w-full border border-slate-200 hover:border-slate-300 bg-slate-50/20 focus:bg-white rounded-2xl p-4 text-xs font-semibold"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-on-surface-variant">Email Address</label>
                  <input
                    type="email"
                    defaultValue="alex.mercer@vedaleo.edu"
                    className="w-full border border-slate-200 hover:border-slate-300 bg-slate-50/20 focus:bg-white rounded-2xl p-4 text-xs font-semibold text-slate-500 cursor-not-allowed"
                    disabled
                  />
                </div>
              </div>

              {successMsg && (
                <p className="text-green-600 text-xs font-bold px-1">{successMsg}</p>
              )}
              {errorMsg && (
                <p className="text-red-500 text-xs font-bold px-1">{errorMsg}</p>
              )}

              <div className="pt-4 border-t border-slate-50">
                <button className="bg-primary hover:bg-primary/95 text-on-primary px-8 py-4.5 rounded-2xl font-bold text-xs shadow-lg shadow-primary/20 squishy-button transition-all">
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Right Column: Scholar Status & AI Diagnostic electives */}
        <div className="col-span-12 xl:col-span-4 space-y-8">
          
          {/* Profile Card Summary */}
          <div className="light-card rounded-[2.5rem] bg-white border border-outline-variant/20 p-8 shadow-xl flex flex-col items-center text-center">
            <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-primary/10 shadow-md ring-4 ring-white mb-6">
              <img
                alt="Julian Vance"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCFUVGgRHW2B3rVh4yhCRg3KXJ6XPcuGG74-VylJmBE-7uJuWzoELIZOGp9rQcyicfTnonSDB3SqWhEe-RwwY3NCU2xnCIKNq_TwEfetUssaEpouKpbaH2r_NFYug6PJyY2932r9-NJD6l96lx_cY_x_FGIr6NeQQSNcn_Qg90hJ-r1dtAs9asF-NpahG4_rlkWl64Ek-y8KhmQP5d9HWLVVy3VTqg2URFBAYd3PRqDnump_hG-Cj9-F0jDPnktCuQ4gLmu0AnQqRA"
              />
            </div>
            
            <h4 className="font-headline text-lg font-extrabold text-on-surface">Alex Mercer</h4>
            <p className="text-xs text-on-surface-variant font-bold mt-1 opacity-70">STEM Path Scholar</p>
            
            <div className="w-full grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-slate-50">
              <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl">
                <p className="text-[10px] text-on-surface-variant font-extrabold uppercase tracking-wider opacity-60">Global Rank</p>
                <p className="text-base font-extrabold text-primary mt-0.5">#402</p>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl">
                <p className="text-[10px] text-on-surface-variant font-extrabold uppercase tracking-wider opacity-60">Accuracy</p>
                <p className="text-base font-extrabold text-secondary mt-0.5">96.4%</p>
              </div>
            </div>
          </div>

          {/* Account Security Banner */}
          <div className="p-6 rounded-[2rem] bg-gradient-to-tr from-secondary/5 to-primary/5 border border-primary/10 space-y-4 shadow-md">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-secondary text-[24px]">verified_user</span>
              <h4 className="font-headline text-xs font-extrabold uppercase text-secondary tracking-wider">Account Protection</h4>
            </div>
            <p className="text-xs text-on-surface-variant leading-relaxed font-medium">
              Your profile data is encrypted in our secure data centers and is fully HIPAA/FERPA compliant.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}