"use client";

import React, { useState, useEffect } from "react";
import { getStudents } from "@/actions/auth";

export default function AdminStudentManagement() {
  const [students, setStudents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const loadStudents = async () => {
    setLoading(true);
    try {
      const result = await getStudents();
      if (result.data) {
        setStudents(result.data);
      } else {
        console.error(result.error);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  return (
    <div className="space-y-12">
      <section className="mb-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-outline-variant/20 pb-6">
          <div>
            <h2 className="text-3xl font-extrabold text-on-surface font-headline tracking-tight">
              Student Data Management
            </h2>
            <p className="text-on-surface-variant text-sm mt-1.5 opacity-80">
              Audit enrolled students, class designations, and database permissions.
            </p>
          </div>
        </div>
      </section>

      <div className="light-card rounded-[2.5rem] bg-white border border-outline-variant/20 shadow-xl overflow-hidden">
        <div className="p-8 border-b border-slate-50 flex justify-between items-center">
          <h3 className="font-headline text-base font-extrabold text-on-surface">Registered Scholars</h3>
          <span className="text-xs font-bold text-slate-500">
            Total Enrolled: {loading ? "..." : students.length} Students
          </span>
        </div>
        
        {loading ? (
          <div className="p-12 flex flex-col items-center justify-center space-y-4">
            <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-brand-blue"></div>
            <p className="text-xs font-bold text-slate-400">Loading Scholar Directory...</p>
          </div>
        ) : students.length === 0 ? (
          <div className="p-16 flex flex-col items-center justify-center text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400">
              <span className="material-symbols-outlined text-[32px]">school</span>
            </div>
            <div className="space-y-1">
              <h4 className="text-lg font-extrabold text-slate-800">No students registered</h4>
              <p className="text-xs text-slate-400 max-w-sm">
                There are currently no registered scholars in the database.
              </p>
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto overflow-y-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 text-xs font-bold text-slate-500 uppercase">
                  <th className="p-6">Student Name</th>
                  <th className="p-6">Age</th>
                  <th className="p-6">Cohort Class</th>
                  <th className="p-6">Contact Info</th>
                  <th className="p-6">Location</th>
                  <th className="p-6">Status</th>
                  <th className="p-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map((item, idx) => (
                  <tr key={item.id || idx} className="border-b border-slate-100 text-xs font-semibold text-slate-700 hover:bg-slate-50/55 transition-colors">
                    <td className="p-6 font-bold text-on-surface">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs uppercase shrink-0 shadow-sm border border-primary/5">
                          {item.full_name ? item.full_name.substring(0, 2) : "ST"}
                        </div>
                        <span className="truncate max-w-[140px] font-bold text-on-surface font-headline">{item.full_name}</span>
                      </div>
                    </td>
                    <td className="p-6 text-slate-600 font-medium">
                      {item.age !== undefined && item.age !== null ? `${item.age} yrs` : "N/A"}
                    </td>
                    <td className="p-6">
                      <span className="px-3 py-1.5 bg-slate-50 border border-slate-150 rounded-xl text-slate-600 font-bold dark:border-transparent">
                        Class {item.class_name || "N/A"}
                      </span>
                    </td>
                    <td className="p-6">
                      <div className="space-y-0.5">
                        <p className="font-semibold text-slate-800">{item.email}</p>
                        <p className="text-[10px] text-slate-400 font-medium">{item.phone || "No Phone Number"}</p>
                      </div>
                    </td>
                    <td className="p-6">
                      <div className="space-y-0.5">
                        <p className="font-semibold text-slate-800">{item.country || "N/A"}</p>
                        <p className="text-[10px] text-slate-400 font-medium truncate max-w-[150px]" title={item.address}>
                          {item.address || "No Address"}
                        </p>
                      </div>
                    </td>
                    <td className="p-6">
                      <span className="bg-emerald-50 text-emerald-600 border border-emerald-100 px-2.5 py-1 rounded-md text-[10px] font-extrabold uppercase">
                        Active
                      </span>
                    </td>
                    <td className="p-6 text-right">
                      <button className="px-4 py-2 bg-slate-50 hover:bg-slate-100 rounded-xl font-bold border border-slate-200 transition-all active:scale-95 cursor-pointer hover:shadow-sm">
                        Audit Records
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
