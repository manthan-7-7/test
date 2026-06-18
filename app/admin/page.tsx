"use client";

import { useState } from "react";
import { createTeacher } from "@/actions/auth";
import Sidebar from "@/components/Sidebar";
import { Users, GraduationCap, BookOpen, Activity, UserPlus } from "lucide-react";
export const dynamic = "force-dynamic";

export default function AdminDashboard() {
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* Sidebar Navigation */}
      <Sidebar />

      {/* Main Content Area */}
      <main className="flex-1 p-6 sm:p-8 lg:p-10 overflow-y-auto">
        {/* HEADER */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-200/60 pb-6">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              Admin Dashboard
            </h1>
            <p className="text-slate-500 mt-1.5 text-sm sm:text-base">
              Manage school access, teachers, and K-12 learning tools
            </p>
          </div>
          
          {/* Quick Info Tag */}
          <div className="self-start sm:self-center px-4 py-2 bg-brand-blue-light text-brand-blue text-xs font-bold rounded-xl border border-brand-blue/10">
            School Year: 2026-2027
          </div>
        </div>

        {/* GRID LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* CREATE TEACHER CARD */}
          <div className="lg:col-span-2 bg-white border border-slate-100 rounded-[32px] p-6 sm:p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 bg-brand-blue-light text-brand-blue rounded-2xl">
                <UserPlus size={22} className="stroke-[2.5]" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900">
                  Create Teacher Account
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Provide platform credentials for a new instructor
                </p>
              </div>
            </div>

            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const form = e.currentTarget;
                const formData = new FormData(form);

                setError("");
                setSuccess("");

                const result = await createTeacher(formData);

                if (result?.error) {
                  setError(result.error);
                  return;
                }

                setSuccess("Teacher account created successfully!");
                form.reset();
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  name="full_name"
                  placeholder="Teacher Full Name"
                  className="w-full border border-slate-200 hover:border-slate-300 bg-slate-50/20 focus:bg-white rounded-2xl p-3.5 text-sm"
                  required
                />

                <input
                  name="teacher_subject"
                  placeholder="Teaching Subject (e.g., Mathematics)"
                  className="w-full border border-slate-200 hover:border-slate-300 bg-slate-50/20 focus:bg-white rounded-2xl p-3.5 text-sm"
                  required
                />
              </div>

              <input
                name="email"
                type="email"
                placeholder="Teacher Email Address"
                className="w-full border border-slate-200 hover:border-slate-300 bg-slate-50/20 focus:bg-white rounded-2xl p-3.5 text-sm"
                required
              />

              <input
                name="password"
                type="password"
                placeholder="Temporary Password"
                className="w-full border border-slate-200 hover:border-slate-300 bg-slate-50/20 focus:bg-white rounded-2xl p-3.5 text-sm"
                required
              />

              {error && (
                <p className="text-red-500 text-xs font-semibold px-1">
                  {error}
                </p>
              )}

              {success && (
                <p className="text-green-600 text-xs font-semibold px-1">
                  {success}
                </p>
              )}

              <button className="w-full bg-brand-blue hover:bg-brand-blue-hover text-white rounded-2xl py-3.5 px-4 font-bold shadow-lg shadow-brand-blue/20 hover:shadow-brand-blue/35 transition-all text-sm transform active:scale-[0.99] flex items-center justify-center gap-2">
                Create Teacher Account
              </button>
            </form>
          </div>

          {/* STATS AREA */}
          <div className="space-y-4">
            
            {/* STAT CARD 1: STUDENTS */}
            <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm flex items-center gap-4">
              <div className="p-4 bg-brand-blue-light text-brand-blue rounded-2xl">
                <Users size={24} className="stroke-[2.2]" />
              </div>
              <div>
                <h3 className="text-slate-400 text-xs font-bold uppercase tracking-wider">
                  Total Students
                </h3>
                <p className="text-3xl font-extrabold text-slate-800 mt-0.5">
                  120
                </p>
              </div>
            </div>

            {/* STAT CARD 2: TEACHERS */}
            <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm flex items-center gap-4">
              <div className="p-4 bg-blue-500/10 text-blue-600 rounded-2xl">
                <GraduationCap size={24} className="stroke-[2.2]" />
              </div>
              <div>
                <h3 className="text-slate-400 text-xs font-bold uppercase tracking-wider">
                  Total Teachers
                </h3>
                <p className="text-3xl font-extrabold text-slate-800 mt-0.5">
                  12
                </p>
              </div>
            </div>

            {/* STAT CARD 3: CLASSES */}
            <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm flex items-center gap-4">
              <div className="p-4 bg-indigo-500/10 text-indigo-600 rounded-2xl">
                <BookOpen size={24} className="stroke-[2.2]" />
              </div>
              <div>
                <h3 className="text-slate-400 text-xs font-bold uppercase tracking-wider">
                  Active Classes
                </h3>
                <p className="text-3xl font-extrabold text-slate-800 mt-0.5">
                  18
                </p>
              </div>
            </div>

            {/* STAT CARD 4: PLATFORM STATUS */}
            <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm flex items-center gap-4">
              <div className="p-4 bg-emerald-500/10 text-emerald-600 rounded-2xl">
                <Activity size={24} className="stroke-[2.2]" />
              </div>
              <div>
                <h3 className="text-slate-400 text-xs font-bold uppercase tracking-wider">
                  Platform Status
                </h3>
                <div className="flex items-center gap-2 mt-1">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                  </span>
                  <span className="font-extrabold text-emerald-600 text-sm">
                    Online
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}