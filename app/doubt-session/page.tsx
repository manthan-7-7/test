"use client";

import { useState } from "react";
import Link from "next/link";
import { Calendar, Clock, User, CheckCircle2, ArrowLeft } from "lucide-react";

export default function DoubtSessionPage() {
  const [selectedMentor, setSelectedMentor] = useState("Math Mentor");
  const [selectedDate, setSelectedDate] = useState("2026-06-08");
  const [selectedTime, setSelectedTime] = useState("10:00 AM");
  const [submitted, setSubmitted] = useState(false);

  const mentors = [
    { name: "Mrs. Sharma (Mathematics)", role: "Subject Mentor & Faculty" },
    { name: "Dr. Roy (Physics)", role: "Concerned Faculty" },
    { name: "Miss Ananya (Chemistry)", role: "Subject Mentor" },
  ];

  const dates = [
    { day: "Mon", date: "Jun 8", val: "2026-06-08" },
    { day: "Tue", date: "Jun 9", val: "2026-06-09" },
    { day: "Wed", date: "Jun 10", val: "2026-06-10" },
    { day: "Thu", date: "Jun 11", val: "2026-06-11" },
    { day: "Fri", date: "Jun 12", val: "2026-06-12" },
  ];

  const times = ["09:00 AM", "10:30 AM", "01:00 PM", "02:30 PM", "04:00 PM"];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <style>{`
        body {
          margin: 0;
          background-color: #f8fafc;
          font-family: 'Plus Jakarta Sans', sans-serif;
        }
      `}</style>

      {/* HEADER */}
      <header className="bg-white border-b border-slate-200/80 px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-slate-500 hover:text-blue-600 font-semibold text-sm transition-colors">
          <ArrowLeft size={16} />
          Back to Vedabot
        </Link>
        <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-xs font-bold border border-blue-100">
          Personalized Learning Portal
        </span>
      </header>

      {/* MAIN LAYOUT */}
      <main className="flex-1 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-2xl bg-white border border-slate-200/80 rounded-[32px] shadow-xl shadow-slate-100/50 overflow-hidden">
          
          {submitted ? (
            <div className="p-8 sm:p-12 text-center flex flex-col items-center justify-center space-y-6 animate-in fade-in zoom-in-95 duration-200">
              <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center border border-green-100 text-green-500 mb-2">
                <CheckCircle2 size={44} className="stroke-[2.2]" />
              </div>
              <div>
                <h1 className="text-3xl font-extrabold text-slate-900">Session Confirmed!</h1>
                <p className="text-slate-500 mt-2 text-sm max-w-md mx-auto">
                  Your 1:1 doubt-solving session has been successfully scheduled. A meeting link and confirmation email have been sent to you.
                </p>
              </div>

              {/* DETAILS SUMMARY CARD */}
              <div className="w-full max-w-md bg-slate-50 border border-slate-150 rounded-2xl p-5 text-left space-y-3">
                <div className="flex justify-between text-xs text-slate-500 border-b border-slate-200/50 pb-2">
                  <span>Mentor / Faculty</span>
                  <span className="font-semibold text-slate-800">{selectedMentor}</span>
                </div>
                <div className="flex justify-between text-xs text-slate-500 border-b border-slate-200/50 pb-2">
                  <span>Date</span>
                  <span className="font-semibold text-slate-800">{selectedDate}</span>
                </div>
                <div className="flex justify-between text-xs text-slate-500">
                  <span>Time</span>
                  <span className="font-semibold text-slate-800">{selectedTime}</span>
                </div>
              </div>

              <div className="flex gap-4 pt-4 w-full justify-center">
                <Link href="/" className="px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold shadow-lg shadow-blue-500/10 transition-all">
                  Return to Chat
                </Link>
                <button onClick={() => setSubmitted(false)} className="px-6 py-3 rounded-2xl border border-slate-200 hover:bg-slate-50 text-slate-600 text-sm font-semibold transition-all">
                  Book Another Session
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="p-6 sm:p-10 space-y-6">
              
              <div className="text-center border-b border-slate-100 pb-5">
                <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Doubt-Solving Session</h1>
                <p className="text-slate-400 text-sm mt-1">Book a 1:1 session with your concerned mentor & faculty</p>
              </div>

              {/* MENTOR SELECTION */}
              <div className="space-y-2.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                  <User size={14} className="text-slate-400" />
                  Select Subject Mentor / Faculty
                </label>
                <div className="grid gap-3">
                  {mentors.map((m, idx) => (
                    <label
                      key={idx}
                      onClick={() => setSelectedMentor(m.name)}
                      className={`border rounded-2xl p-4 flex items-center justify-between cursor-pointer transition-all ${
                        selectedMentor === m.name
                          ? "border-blue-500 bg-blue-50/40 shadow-sm"
                          : "border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      <div className="flex flex-col">
                        <span className={`text-sm font-bold ${selectedMentor === m.name ? "text-blue-700" : "text-slate-800"}`}>
                          {m.name}
                        </span>
                        <span className="text-xs text-slate-400 mt-0.5">{m.role}</span>
                      </div>
                      <input
                        type="radio"
                        name="mentor"
                        checked={selectedMentor === m.name}
                        onChange={() => {}}
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 cursor-pointer"
                      />
                    </label>
                  ))}
                </div>
              </div>

              {/* DATE PICKER */}
              <div className="space-y-2.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                  <Calendar size={14} className="text-slate-400" />
                  Select Date
                </label>
                <div className="grid grid-cols-5 gap-2.5">
                  {dates.map((d, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedDate(d.val)}
                      className={`rounded-2xl p-3 flex flex-col items-center border transition-all ${
                        selectedDate === d.val
                          ? "border-blue-500 bg-blue-600 text-white font-bold shadow-md shadow-blue-500/10"
                          : "border-slate-200 bg-slate-50/50 hover:bg-slate-50 text-slate-600"
                      }`}
                    >
                      <span className="text-[10px] uppercase tracking-wider opacity-85">{d.day}</span>
                      <span className="text-sm mt-1">{d.date}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* TIME PICKER */}
              <div className="space-y-2.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                  <Clock size={14} className="text-slate-400" />
                  Select Available Time Slot
                </label>
                <div className="flex flex-wrap gap-2">
                  {times.map((t, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedTime(t)}
                      className={`rounded-xl px-4 py-2.5 text-xs font-semibold border transition-all ${
                        selectedTime === t
                          ? "border-blue-500 bg-blue-50 text-blue-600 font-bold"
                          : "border-slate-200 bg-white hover:border-slate-300 text-slate-600"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* SUBMIT BUTTON */}
              <div className="pt-4 border-t border-slate-100">
                <button
                  type="submit"
                  className="w-full rounded-2xl bg-blue-600 hover:bg-blue-700 text-white py-4 font-bold shadow-lg shadow-blue-500/15 hover:shadow-blue-500/30 transition-all text-sm active:scale-[0.99]"
                >
                  Confirm & Schedule Session
                </button>
              </div>

            </form>
          )}

        </div>
      </main>
    </div>
  );
}
