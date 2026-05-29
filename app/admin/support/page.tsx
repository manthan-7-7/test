"use client";

import React from "react";

export default function AdminSupport() {
  const tickets = [
    { sender: "Dr. Elena Vance", category: "Technical Glitch", desc: "Interactive whiteboard canvas does not clear completely on mobile browsers.", date: "May 29, 2026", status: "Pending Audit" },
    { sender: "Mikhail Volkov", category: "Roster Issue", desc: "Grade 11 - STEM B classroom syllabus requires additional module logs.", date: "May 28, 2026", status: "Resolved" }
  ];

  return (
    <div className="space-y-12">
      <section className="mb-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-outline-variant/20 pb-6">
          <div>
            <h2 className="text-3xl font-extrabold text-on-surface font-headline tracking-tight">
              Support &amp; Help Tickets
            </h2>
            <p className="text-on-surface-variant text-sm mt-1.5 opacity-80">
              Audit platform tickets submitted by instructors or scholars.
            </p>
          </div>
        </div>
      </section>

      <div className="light-card rounded-[2.5rem] bg-white border border-outline-variant/20 shadow-xl p-8 space-y-6">
        <h3 className="font-headline text-base font-extrabold text-on-surface">Active Tickets</h3>
        
        <div className="space-y-4">
          {tickets.map((item, idx) => (
            <div key={idx} className="p-5 rounded-2xl border border-slate-100 flex flex-wrap items-center justify-between gap-4 hover:shadow-md transition-shadow bg-white">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[20px]">contact_support</span>
                </div>
                <div>
                  <h4 className="font-bold text-sm text-on-surface">{item.sender} • {item.category}</h4>
                  <p className="text-xs text-on-surface-variant/80 font-bold mt-1 max-w-xl">
                    {item.desc}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <span className={`text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-md border ${
                  item.status === "Resolved" ? "bg-emerald-50 text-emerald-600 border-emerald-100" : "bg-amber-50 text-amber-600 border-amber-100"
                }`}>
                  {item.status}
                </span>
                <button className="px-5 py-2 bg-primary/5 hover:bg-primary/10 text-primary font-bold rounded-xl text-xs">
                  Review Ticket
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
