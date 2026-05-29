"use client";

import React from "react";

export default function AdminTeacherManagement() {
  const teachers = [
    { name: "Dr. Elena Vance", subject: "Mathematics & Science", email: "elena.vance@vedaleo.edu", status: "Active" },
    { name: "Sarah Jenkins", subject: "UX & Product Design", email: "sarah.j@vedaleo.edu", status: "Active" },
    { name: "Mikhail Volkov", subject: "AI & Neural Networks", email: "mikhail.v@vedaleo.edu", status: "Active" }
  ];

  return (
    <div className="space-y-12">
      <section className="mb-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-outline-variant/20 pb-6">
          <div>
            <h2 className="text-3xl font-extrabold text-on-surface font-headline tracking-tight">
              Teacher Management
            </h2>
            <p className="text-on-surface-variant text-sm mt-1.5 opacity-80">
              Manage teacher platform rosters, classrooms assigned, and teaching subjects.
            </p>
          </div>
        </div>
      </section>

      <div className="light-card rounded-[2.5rem] bg-white border border-outline-variant/20 shadow-xl overflow-hidden">
        <div className="p-8 border-b border-slate-50 flex justify-between items-center">
          <h3 className="font-headline text-base font-extrabold text-on-surface">Instructors Index</h3>
          <span className="text-xs font-bold text-slate-500">Total Registered: {teachers.length} Instructors</span>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 text-xs font-bold text-slate-500 uppercase">
                <th className="p-6">Instructor Name</th>
                <th className="p-6">Specialization Subject</th>
                <th className="p-6">Platform Email</th>
                <th className="p-6">Status</th>
                <th className="p-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {teachers.map((item, idx) => (
                <tr key={idx} className="border-b border-slate-100 text-xs font-semibold text-slate-700 hover:bg-slate-50/55 transition-colors">
                  <td className="p-6 font-bold text-on-surface">{item.name}</td>
                  <td className="p-6">{item.subject}</td>
                  <td className="p-6">{item.email}</td>
                  <td className="p-6">
                    <span className="bg-emerald-50 text-emerald-600 border border-emerald-100 px-2.5 py-1 rounded-md text-[10px] font-extrabold uppercase">
                      {item.status}
                    </span>
                  </td>
                  <td className="p-6 text-right">
                    <button className="px-4 py-2 bg-slate-50 hover:bg-slate-100 rounded-xl font-bold border border-slate-200">
                      Edit Profile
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
