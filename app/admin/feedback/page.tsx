"use client";

import React from "react";

export default function AdminFeedback() {
  const feedback = [
    { student: "Alex Mercer", instructor: "Dr. Elena Vance", course: "Quantum Physics Labs", rating: "5/5", comment: "Outstanding simulations! The double-slit diffraction model makes understanding wave interference incredibly easy." },
    { student: "Sarah Jenkins", instructor: "Mikhail Volkov", course: "Neural Networks Elective", rating: "4.8/5", comment: "Excellent structure and very clear explanations. I really enjoy the AI diagnostics workspace integration." },
    { student: "Mike Thorne", instructor: "Dr. Elena Vance", course: "Quantum Physics Labs", rating: "4.5/5", comment: "Great whiteboard drawings. Responding to students in live chats is super helpful." }
  ];

  return (
    <div className="space-y-12">
      <section className="mb-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-outline-variant/20 pb-6">
          <div>
            <h2 className="text-3xl font-extrabold text-on-surface font-headline tracking-tight">
              Feedback Monitoring
            </h2>
            <p className="text-on-surface-variant text-sm mt-1.5 opacity-80">
              Track student evaluation feedback log profiles, instructor reviews, and platform metrics.
            </p>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {feedback.map((item, idx) => (
          <div key={idx} className="light-card rounded-[2.5rem] p-6 bg-white border border-outline-variant/20 shadow-xl flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-bold text-sm text-on-surface">{item.student}</h4>
                  <p className="text-[10px] text-on-surface-variant/80 font-bold mt-0.5">Instructor: {item.instructor}</p>
                </div>
                <span className="bg-primary/10 text-primary border border-primary/20 px-2.5 py-1 rounded-md text-[10px] font-extrabold">
                  {item.rating}
                </span>
              </div>
              
              <p className="text-xs text-on-surface-variant/90 leading-relaxed font-semibold italic">
                &quot;{item.comment}&quot;
              </p>
            </div>
            
            <div className="pt-4 border-t border-slate-50 mt-6 flex justify-between items-center text-[10px] font-bold text-slate-500">
              <span>Course: {item.course}</span>
              <button className="text-primary hover:underline">Acknowledge</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
