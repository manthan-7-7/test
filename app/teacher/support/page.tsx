"use client";

import React, { useState, useEffect } from "react";
import { addTicket } from "@/lib/ticketsService";

export default function TeacherSupport() {
  const [category, setCategory] = useState("Platform Technical Glitch");
  const [desc, setDesc] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const [teacherInfo, setTeacherInfo] = useState({ name: "tejas moon", email: "tejas.moon@vedaleo.com" });

  useEffect(() => {
    if (typeof window !== "undefined") {
      const userStr = localStorage.getItem("user");
      if (userStr) {
        try {
          const user = JSON.parse(userStr);
          setTeacherInfo({
            name: user.name || "tejas moon",
            email: user.email || "tejas.moon@vedaleo.com"
          });
        } catch (e) {
          console.error(e);
        }
      }
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setSubmitting(true);

    if (!desc.trim()) {
      setError("Please describe the issue in detail.");
      setSubmitting(false);
      return;
    }

    try {
      await addTicket({
        sender: teacherInfo.name,
        senderEmail: teacherInfo.email,
        role: "teacher",
        category,
        desc
      });
      setSuccess("Support ticket created. An administrator will review your query shortly.");
      setDesc("");
      setTimeout(() => setSuccess(""), 5000);
    } catch (err: any) {
      setError("Failed to create support ticket. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-12 animate-fade-in">
      <section className="mb-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-outline-variant/20 pb-6">
          <div>
            <h2 className="text-3xl font-extrabold text-on-surface font-headline tracking-tight">
              Support Center
            </h2>
            <p className="text-on-surface-variant text-sm mt-1.5 opacity-80">
              Submit help requests to the administrative console and track resolution progress.
            </p>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-12 gap-8">
        
        {/* Left Column: Create Support Ticket */}
        <div className="col-span-12 xl:col-span-6">
          <div className="light-card rounded-[2.5rem] bg-white border border-outline-variant/20 p-8 sm:p-10 shadow-xl space-y-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-2xl flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[24px]">contact_support</span>
              </div>
              <div>
                <h3 className="font-headline text-lg font-extrabold text-on-surface">Create Support Ticket</h3>
                <p className="text-[11px] text-on-surface-variant/80 font-bold mt-0.5">Let administrative console review your query</p>
              </div>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">Issue Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full border border-slate-200 hover:border-slate-350 rounded-2xl p-4 text-xs font-semibold bg-white outline-none focus:border-primary transition-all"
                >
                  <option value="Platform Technical Glitch">Platform Technical Glitch</option>
                  <option value="Student Roster Discrepancies">Student Roster Discrepancies</option>
                  <option value="Payment &amp; Wallet Issues">Payment &amp; Wallet Issues</option>
                  <option value="Curriculum Scheduling Conflict">Curriculum Scheduling Conflict</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">Detailed Description</label>
                <textarea
                  value={desc}
                  onChange={(e) => setDesc(e.target.value)}
                  placeholder="Explain the issue in detail..."
                  rows={5}
                  className="w-full border border-slate-200 hover:border-slate-350 rounded-2xl p-4 text-xs font-semibold bg-white outline-none focus:border-primary transition-all resize-none"
                  required
                />
              </div>

              {error && (
                <div className="bg-red-50 text-red-600 border border-red-150 p-4 rounded-xl text-xs font-bold flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px]">error</span>
                  <span>{error}</span>
                </div>
              )}
              {success && (
                <div className="bg-emerald-50 text-emerald-700 border border-emerald-150 p-4 rounded-xl text-xs font-bold flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px]">check_circle</span>
                  <span>{success}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className={`w-full py-4.5 bg-primary hover:bg-primary/95 text-on-primary font-bold rounded-2xl text-xs shadow-lg shadow-primary/20 transition-all flex items-center justify-center gap-2 cursor-pointer ${
                  submitting ? "brightness-95 opacity-80 cursor-not-allowed" : "active:scale-[0.99]"
                }`}
              >
                <span>{submitting ? "Submitting Request..." : "Submit Support Request"}</span>
                <span className="material-symbols-outlined text-[16px]">send</span>
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: FAQ / Quick help */}
        <div className="col-span-12 xl:col-span-6">
          <div className="glass-card rounded-[2.5rem] p-8 sm:p-10 space-y-6 bg-white/70 border border-slate-100 shadow-xl">
            <h3 className="text-sm font-extrabold text-on-surface uppercase tracking-wider font-headline">Frequently Asked Questions</h3>
            <div className="space-y-4">
              <details className="p-5 rounded-2xl border border-slate-200/50 bg-white/60 cursor-pointer hover:bg-white/80 transition-all group">
                <summary className="text-xs font-bold text-on-surface flex justify-between items-center outline-none list-none">
                  <span>How do I export class student rosters?</span>
                  <span className="material-symbols-outlined text-slate-400 group-hover:text-primary transition-colors text-[18px]">expand_more</span>
                </summary>
                <p className="text-xs text-on-surface-variant/80 mt-3 leading-relaxed font-semibold pl-4 border-l-2 border-primary/20">
                  Navigate to the &quot;Student Enrollment&quot; tab and click &quot;Download CSV&quot; inside the table actions menu.
                </p>
              </details>
              <details className="p-5 rounded-2xl border border-slate-200/50 bg-white/60 cursor-pointer hover:bg-white/80 transition-all group">
                <summary className="text-xs font-bold text-on-surface flex justify-between items-center outline-none list-none">
                  <span>Can I reschedule an active live classroom session?</span>
                  <span className="material-symbols-outlined text-slate-400 group-hover:text-primary transition-colors text-[18px]">expand_more</span>
                </summary>
                <p className="text-xs text-on-surface-variant/80 mt-3 leading-relaxed font-semibold pl-4 border-l-2 border-primary/20">
                  Yes, you can edit or cancel active schedules directly inside the &quot;Classes Calendar&quot; view.
                </p>
              </details>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
