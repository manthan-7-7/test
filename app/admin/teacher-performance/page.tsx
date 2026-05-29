"use client";

import React from "react";

export default function AdminTeacherPerformance() {
  const performance = [
    { name: "Dr. Elena Vance", rating: "4.9 / 5.0", courses: "2 Active Courses", students: "56 Undergrads", status: "Exceptional" },
    { name: "Sarah Jenkins", rating: "4.8 / 5.0", courses: "1 Active Course", students: "42 Enrolled", status: "Exceptional" },
    { name: "Mikhail Volkov", rating: "4.7 / 5.0", courses: "1 Active Course", students: "38 Enrolled", status: "Good" }
  ];

  return (
    <div className="space-y-12">
      <section className="mb-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-outline-variant/20 pb-6">
          <div>
            <h2 className="text-3xl font-extrabold text-on-surface font-headline tracking-tight">
              Teacher Performance Review
            </h2>
            <p className="text-on-surface-variant text-sm mt-1.5 opacity-80">
              Audit scholar success stats, classroom ratings, and instructor audits.
            </p>
          </div>
        </div>
      </section>

      <div className="light-card rounded-[2.5rem] bg-white border border-outline-variant/20 shadow-xl overflow-hidden">
        <div className="p-8 border-b border-slate-50 flex justify-between items-center">
          <h3 className="font-headline text-base font-extrabold text-on-surface">Instructor Ratings</h3>
          <span className="text-xs font-bold text-slate-500">School Term: Fall 2026</span>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 text-xs font-bold text-slate-500 uppercase">
                <th className="p-6">Instructor Name</th>
                <th className="p-6">Overall Score</th>
                <th className="p-6">Curriculum Load</th>
                <th className="p-6">Scholar Roster</th>
                <th className="p-6">Evaluation</th>
                <th className="p-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {performance.map((item, idx) => (
                <tr key={idx} className="border-b border-slate-100 text-xs font-semibold text-slate-700 hover:bg-slate-50/55 transition-colors">
                  <td className="p-6 font-bold text-on-surface">{item.name}</td>
                  <td className="p-6 font-mono font-bold text-primary">{item.rating}</td>
                  <td className="p-6">{item.courses}</td>
                  <td className="p-6">{item.students}</td>
                  <td className="p-6">
                    <span className="bg-emerald-50 text-emerald-600 border border-emerald-100 px-2.5 py-1 rounded-md text-[10px] font-extrabold uppercase">
                      {item.status}
                    </span>
                  </td>
                  <td className="p-6 text-right">
                    <button className="px-4 py-2 bg-slate-50 hover:bg-slate-100 rounded-xl font-bold border border-slate-200">
                      Audit Performance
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
