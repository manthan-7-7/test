"use client";

import React from "react";

export default function TeacherProfile() {
  return (
    <div className="space-y-12">
      <section className="mb-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-outline-variant/20 pb-6">
          <div>
            <h2 className="text-3xl font-extrabold text-on-surface font-headline tracking-tight">
              Dr. Elena Vance Profile
            </h2>
            <p className="text-on-surface-variant text-sm mt-1.5 opacity-80">
              Instructor academic highlights, qualifications, and class performance records.
            </p>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-12 gap-8">
        
        {/* Left Column: Profile Card */}
        <div className="col-span-12 xl:col-span-4">
          <div className="light-card rounded-[2.5rem] bg-white border border-outline-variant/20 p-8 shadow-xl flex flex-col items-center text-center">
            <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-primary/10 shadow-md ring-4 ring-white mb-6">
              <img
                alt="Dr. Elena Vance"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDeDVDIm94g-wOUcyZ7qzAKI3O5cRrFQrsViZfC37Wx2Mz7XM6eI94ipWyzcLu5RHDFmj0rQU2jIHgkVGoMzwdlANIDaSuWYw80hM_Cmz7FGFddiLpBScoAS94xvPMYOL0O7NhUKUdp3-fCW7S9np4NxNM5i1MDZqUMZkIcTn2wvwVFl_Awck-32OOsZtsUmeg-ZBeMaKsJ5lpO6VjBmR2ATUGhAb-JnkTPypKLl8iGSN7Kw95pIJnm1wSnUKz9YjXtpkjJ_pkOKQ"
              />
            </div>
            
            <h4 className="font-headline text-lg font-extrabold text-on-surface">Dr. Elena Vance</h4>
            <p className="text-xs text-on-surface-variant font-bold mt-1 opacity-70">Senior Instructor • PhD in Physics</p>
            
            <div className="w-full grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-slate-50">
              <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl">
                <p className="text-[10px] text-on-surface-variant font-extrabold uppercase tracking-wider opacity-60">Success Rate</p>
                <p className="text-base font-extrabold text-primary mt-0.5">98.4%</p>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl">
                <p className="text-[10px] text-on-surface-variant font-extrabold uppercase tracking-wider opacity-60">Avg. Rating</p>
                <p className="text-base font-extrabold text-secondary mt-0.5">4.9/5</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Bio / Highlights */}
        <div className="col-span-12 xl:col-span-8">
          <div className="light-card rounded-[2.5rem] bg-white border border-outline-variant/20 p-8 sm:p-10 shadow-xl space-y-6">
            <h3 className="font-headline text-lg font-extrabold text-on-surface">Biography &amp; Achievements</h3>
            <p className="text-on-surface-variant text-sm leading-relaxed opacity-95">
              Dr. Elena Vance holds a doctorate in Quantum Physics from MIT. With over 15 years of active research and K-12 advanced curriculum development experience, she designs high-fidelity simulation labs to make complex particle mechanics and string theory accessible to elite high school scholars.
            </p>
            <div className="p-6 rounded-2xl bg-surface-container-low border border-slate-100 space-y-3">
              <h4 className="font-extrabold text-sm text-primary">Academic Focus Areas:</h4>
              <ul className="list-disc pl-5 text-xs sm:text-sm text-on-surface-variant space-y-2 font-medium">
                <li>Double-Slit Diffraction Interference Simulations</li>
                <li>Syllabi Structuring for Particle Elective Modules</li>
                <li>AI Companion hot-spot student focus tracking</li>
              </ul>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
