"use client";

import React from "react";

export default function AdminPayments() {
  const transactions = [
    { student: "Alex Mercer", desc: "Course: Advanced UX Design", amount: "$150.00", date: "May 29, 2026", status: "Completed" },
    { student: "Sarah Jenkins", desc: "Course: Quantum Physics Elective", amount: "$250.00", date: "May 28, 2026", status: "Completed" },
    { student: "Mike Thorne", desc: "Elite Scholar Subscription", amount: "$49.00", date: "May 25, 2026", status: "Completed" }
  ];

  return (
    <div className="space-y-12">
      <section className="mb-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-outline-variant/20 pb-6">
          <div>
            <h2 className="text-3xl font-extrabold text-on-surface font-headline tracking-tight">
              Payment Management
            </h2>
            <p className="text-on-surface-variant text-sm mt-1.5 opacity-80">
              Audit billing profiles, course subscription purchases, and ledger transactions.
            </p>
          </div>
        </div>
      </section>

      <div className="light-card rounded-[2.5rem] bg-white border border-outline-variant/20 shadow-xl overflow-hidden">
        <div className="p-8 border-b border-slate-50 flex justify-between items-center">
          <h3 className="font-headline text-base font-extrabold text-on-surface">Ledger Entries</h3>
          <span className="text-xs font-bold text-slate-500">Billing Cycle: May 2026</span>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 text-xs font-bold text-slate-500 uppercase">
                <th className="p-6">Scholar name</th>
                <th className="p-6">Description</th>
                <th className="p-6">Transaction Date</th>
                <th className="p-6">Ledger Amount</th>
                <th className="p-6">Status</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((item, idx) => (
                <tr key={idx} className="border-b border-slate-100 text-xs font-semibold text-slate-700 hover:bg-slate-50/55 transition-colors">
                  <td className="p-6 font-bold text-on-surface">{item.student}</td>
                  <td className="p-6">{item.desc}</td>
                  <td className="p-6">{item.date}</td>
                  <td className="p-6 font-mono font-bold text-primary">{item.amount}</td>
                  <td className="p-6">
                    <span className="bg-emerald-50 text-emerald-600 border border-emerald-100 px-2.5 py-1 rounded-md text-[10px] font-extrabold uppercase">
                      {item.status}
                    </span>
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
