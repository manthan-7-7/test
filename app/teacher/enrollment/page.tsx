"use client";

import React from "react";

export default function TeacherEnrollment() {
  const students = [
    { name: "Alex Mercer", class: "Grade 11 - STEM A", email: "alex.mercer@vedaleo.edu", rank: "Lvl 42", status: "Active" },
    { name: "Sarah Jenkins", class: "Grade 11 - STEM A", email: "sarah.j@vedaleo.edu", rank: "Lvl 45", status: "Active" },
    { name: "Mike Thorne", class: "Grade 11 - STEM B", email: "mike.t@vedaleo.edu", rank: "Lvl 38", status: "Active" },
    { name: "Julian Vance", class: "Grade 11 - STEM A", email: "julian.v@vedaleo.edu", rank: "Lvl 44", status: "Active" }
  ];

  return (
    <div className="space-y-12">
      <section className="mb-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-outline-variant/20 pb-6">
          <div>
            <h2 className="text-3xl font-extrabold text-on-surface font-headline tracking-tight">
              Student Enrollment Roster
            </h2>
            <p className="text-on-surface-variant text-sm mt-1.5 opacity-80">
              View student registration data, platform levels, and active cohort classes.
            </p>
          </div>
        </div>
      </section>

      <div className="light-card rounded-[2.5rem] bg-white border border-outline-variant/20 shadow-xl overflow-hidden">
        <div className="p-8 border-b border-slate-50 flex justify-between items-center">
          <h3 className="font-headline text-base font-extrabold text-on-surface">Active Student Cohort</h3>
          <span className="text-xs font-bold text-slate-500">Total Enrolled: {students.length} Students</span>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 text-xs font-bold text-slate-500 uppercase">
                <th className="p-6">Student Name</th>
                <th className="p-6">Cohort Class</th>
                <th className="p-6">Email Address</th>
                <th className="p-6">LMS Mastery Rank</th>
                <th className="p-6">Status</th>
                <th className="p-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student, idx) => (
                <tr key={idx} className="border-b border-slate-100 text-xs font-semibold text-slate-700 hover:bg-slate-50/55 transition-colors">
                  <td className="p-6 font-bold text-on-surface">{student.name}</td>
                  <td className="p-6">{student.class}</td>
                  <td className="p-6">{student.email}</td>
                  <td className="p-6">
                    <span className="text-primary bg-primary/10 px-2.5 py-1 rounded-md font-bold">
                      {student.rank}
                    </span>
                  </td>
                  <td className="p-6">
                    <span className="bg-emerald-50 text-emerald-600 border border-emerald-100 px-2 py-0.5 rounded-md text-[10px] font-extrabold uppercase">
                      {student.status}
                    </span>
                  </td>
                  <td className="p-6 text-right">
                    <button className="px-4 py-2 bg-slate-50 hover:bg-slate-100 rounded-xl font-bold border border-slate-200">
                      View Progress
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
