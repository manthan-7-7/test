"use client";

import React, { useState, useEffect } from "react";
import { addTicket } from "@/lib/ticketsService";

export default function StudentSupport() {
  const [category, setCategory] = useState("Platform Technical Glitch");
  const [desc, setDesc] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  
  const [studentInfo, setStudentInfo] = useState({ name: "Alex Mercer", email: "alex.mercer@vedaleo.com" });

  useEffect(() => {
    if (typeof window !== "undefined") {
      const userStr = localStorage.getItem("user");
      if (userStr) {
        try {
          const user = JSON.parse(userStr);
          setStudentInfo({
            name: user.name || "Student",
            email: user.email || "student@vedaleo.com"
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
      setError("Please describe your issue in detail.");
      setSubmitting(false);
      return;
    }

    try {
      await addTicket({
        sender: studentInfo.name,
        senderEmail: studentInfo.email,
        role: "student",
        category,
        desc
      });

      setSuccess("Support ticket created. An administrator will review your query shortly.");
      setDesc("");
      setTimeout(() => setSuccess(""), 5000);
    } catch (err: any) {
      setError(err?.message || "Failed to submit support ticket. Please try again.");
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
                <p className="text-[11px] text-on-surface-variant/80 font-bold mt-0.5">Let us know what issue you are experiencing</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">Issue Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full border border-slate-200 hover:border-slate-350 rounded-2xl p-4 text-xs font-semibold bg-white outline-none focus:border-primary transition-all"
                >
                  <option value="Platform Technical Glitch">Platform Technical Glitch</option>
                  <option value="Grading &amp; Assignment Query">Grading &amp; Assignment Query</option>
                  <option value="Course Enrollment &amp; Syllabus Help">Course Enrollment &amp; Syllabus Help</option>
                  <option value="Account &amp; Privacy Settings">Account &amp; Privacy Settings</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">Detailed Description</label>
                <textarea
                  value={desc}
                  onChange={(e) => setDesc(e.target.value)}
                  placeholder="Explain the issue in detail..."
                  rows={6}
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
                  <span>How do I review my laboratory assignments?</span>
                  <span className="material-symbols-outlined text-slate-400 group-hover:text-primary transition-colors text-[18px]">expand_more</span>
                </summary>
                <p className="text-xs text-on-surface-variant/85 mt-3 leading-relaxed font-semibold pl-4 border-l-2 border-primary/20">
                  Navigate to your Classroom dashboard or click on active Courses to see detailed grading breakdowns and labs.
                </p>
              </details>
              <details className="p-5 rounded-2xl border border-slate-200/50 bg-white/60 cursor-pointer hover:bg-white/80 transition-all group">
                <summary className="text-xs font-bold text-on-surface flex justify-between items-center outline-none list-none">
                  <span>Where can I view active live session links?</span>
                  <span className="material-symbols-outlined text-slate-400 group-hover:text-primary transition-colors text-[18px]">expand_more</span>
                </summary>
                <p className="text-xs text-on-surface-variant/85 mt-3 leading-relaxed font-semibold pl-4 border-l-2 border-primary/20">
                  Click on the &quot;Live Classes&quot; sidebar tab to join scheduled sessions or audit previous recorded sessions.
                </p>
              </details>
              <details className="p-5 rounded-2xl border border-slate-200/50 bg-white/60 cursor-pointer hover:bg-white/80 transition-all group">
                <summary className="text-xs font-bold text-on-surface flex justify-between items-center outline-none list-none">
                  <span>How does the scholar portal gamification work?</span>
                  <span className="material-symbols-outlined text-slate-400 group-hover:text-primary transition-colors text-[18px]">expand_more</span>
                </summary>
                <p className="text-xs text-on-surface-variant/85 mt-3 leading-relaxed font-semibold pl-4 border-l-2 border-primary/20">
                  Every complete module, active class attend, or high-score lab awards XP, which upgrades your Scholar Level seen in your mini profile.
                </p>
              </details>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
