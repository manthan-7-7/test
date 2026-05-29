"use client";

import React from "react";

export default function AdminFinance() {
  const statement = [
    { source: "Elite Scholar Subscriptions", type: "Reoccurring", amount: "$84,250.00", status: "Processed" },
    { source: "Quantum Physics Labs Elective", type: "Course Purchases", amount: "$38,400.00", status: "Processed" },
    { source: "Advanced SaaS UX Course", type: "Course Purchases", amount: "$20,200.00", status: "Processed" }
  ];

  return (
    <div className="space-y-12">
      {/* Header Panel */}
      <section className="mb-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-outline-variant/20 pb-6">
          <div>
            <h2 className="text-3xl font-extrabold text-on-surface font-headline tracking-tight">
              Financial Statements
            </h2>
            <p className="text-on-surface-variant text-sm mt-1.5 opacity-80">
              Audit school subscription revenues, course purchases, and financial balance ledgers.
            </p>
          </div>
        </div>
      </section>

      {/* Finance Table */}
      <div className="light-card rounded-[2.5rem] bg-white border border-outline-variant/20 shadow-xl overflow-hidden">
        <div className="p-8 border-b border-slate-50 flex justify-between items-center">
          <h3 className="font-headline text-base font-extrabold text-on-surface">Revenue Breakdown</h3>
          <span className="text-xs font-bold text-slate-500">Gross Total: $142,850.00 USD</span>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 text-xs font-bold text-slate-500 uppercase">
                <th className="p-6">Revenue Stream</th>
                <th className="p-6">Category Type</th>
                <th className="p-6">Transaction Status</th>
                <th className="p-6 text-right">Settled Amount</th>
              </tr>
            </thead>
            <tbody>
              {statement.map((item, idx) => (
                <tr key={idx} className="border-b border-slate-100 text-xs font-semibold text-slate-700 hover:bg-slate-50/55 transition-colors">
                  <td className="p-6 font-bold text-on-surface">{item.source}</td>
                  <td className="p-6">{item.type}</td>
                  <td className="p-6">
                    <span className="bg-emerald-50 text-emerald-600 border border-emerald-100 px-2.5 py-1 rounded-md text-[10px] font-extrabold uppercase">
                      {item.status}
                    </span>
                  </td>
                  <td className="p-6 font-mono font-bold text-primary text-right">{item.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
