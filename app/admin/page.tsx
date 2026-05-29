"use client";

import React, { useState } from "react";
import { createTeacher } from "@/actions/auth";

export default function AdminDashboard() {
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const statistics = [
    { title: "Total Students", count: "24,482", percentage: "+12%", color: "bg-primary/10 text-primary", width: "w-[70%]" },
    { title: "Active Teachers", count: "1,104", percentage: "+5.2%", color: "bg-secondary/10 text-secondary", width: "w-[45%]" },
    { title: "Monthly Revenue", count: "$142,850", percentage: "+8.4%", color: "bg-tertiary-container/20 text-tertiary", width: "w-[82%]" },
  ];

  return (
    <div className="space-y-12">
      {/* Header and Export */}
      <section className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-outline-variant/20 pb-6">
          <div>
            <h2 className="text-3xl font-extrabold text-on-surface font-headline tracking-tight">
              Executive Overview
            </h2>
            <p className="text-on-surface-variant text-sm mt-1.5 opacity-80">
              Welcome back. Here is what&apos;s happening across Vedaleo LMS today.
            </p>
          </div>
          <button className="px-6 py-2.5 bg-white border border-outline-variant/20 rounded-xl text-primary font-bold text-xs flex items-center gap-2 hover:shadow-md transition-all self-start sm:self-auto">
            <span className="material-symbols-outlined text-[16px]">download</span>
            <span>Export CSV</span>
          </button>
        </div>
      </section>

      {/* Bento Grid Stats */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {statistics.map((stat, idx) => (
          <div key={idx} className="glass-card rounded-[24px] p-6">
            <div className="flex justify-between items-start mb-4">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${stat.color}`}>
                <span className="material-symbols-outlined">groups</span>
              </div>
              <span className="text-secondary font-bold text-xs bg-secondary-container/20 px-2.5 py-1 rounded-lg">
                {stat.percentage}
              </span>
            </div>
            <p className="text-on-surface-variant font-bold text-xs uppercase tracking-wider">{stat.title}</p>
            <h3 className="text-3xl font-extrabold mt-1 text-on-surface font-mono">{stat.count}</h3>
            <div className="w-full bg-surface-container rounded-full h-1 mt-4">
              <div className={`bg-primary h-1 rounded-full ${stat.width}`}></div>
            </div>
          </div>
        ))}
      </section>

      {/* Main Action Splits */}
      <div className="grid grid-cols-12 gap-8">
        
        {/* Left Bento: Create Teacher Form */}
        <div className="col-span-12 xl:col-span-8">
          <div className="glass-card rounded-[2.5rem] p-8 sm:p-10 space-y-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-2xl flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[24px]">person_add</span>
              </div>
              <div>
                <h3 className="font-headline text-lg font-extrabold text-on-surface">Create Teacher Account</h3>
                <p className="text-[11px] text-on-surface-variant/80 font-bold mt-0.5">Provide credentials for a new instructor</p>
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
                  className="w-full border border-slate-200 hover:border-slate-300 rounded-2xl p-4 text-xs font-semibold bg-white"
                  required
                />
                <input
                  name="teacher_subject"
                  placeholder="Teaching Subject (e.g., Mathematics)"
                  className="w-full border border-slate-200 hover:border-slate-300 rounded-2xl p-4 text-xs font-semibold bg-white"
                  required
                />
              </div>
              <input
                name="email"
                type="email"
                placeholder="Teacher Email Address"
                className="w-full border border-slate-200 hover:border-slate-300 rounded-2xl p-4 text-xs font-semibold bg-white"
                required
              />
              <input
                name="password"
                type="password"
                placeholder="Temporary Password"
                className="w-full border border-slate-200 hover:border-slate-300 rounded-2xl p-4 text-xs font-semibold bg-white"
                required
              />

              {error && (
                <p className="text-red-500 text-xs font-bold px-1">{error}</p>
              )}
              {success && (
                <p className="text-green-600 text-xs font-bold px-1">{success}</p>
              )}

              <button className="w-full py-4.5 bg-primary text-on-primary font-bold rounded-2xl text-xs hover:brightness-105 shadow-md shadow-primary/10 transition-all flex items-center justify-center gap-2">
                <span>Create Teacher Account</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </button>
            </form>
          </div>
        </div>

        {/* Right Bento: Revenue Chart Mockup */}
        <div className="col-span-12 xl:col-span-4">
          <div className="glass-card rounded-[24px] p-6 h-full flex flex-col justify-between">
            <div className="flex justify-between items-center mb-6">
              <h4 className="font-headline text-base font-extrabold text-on-surface">Revenue Growth</h4>
              <select className="bg-surface-container/50 border-none rounded-lg text-[10px] font-bold px-3 py-1.5 focus:ring-1 focus:ring-primary outline-none">
                <option>Last 6 Months</option>
                <option>Last Year</option>
              </select>
            </div>
            
            <div className="relative h-44 w-full flex items-end justify-between px-2">
              <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 800 200">
                <defs>
                  <linearGradient id="chartGradient" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#4d44e3" stopOpacity="0.2"></stop>
                    <stop offset="100%" stopColor="#4d44e3" stopOpacity="0"></stop>
                  </linearGradient>
                </defs>
                <path d="M0,150 Q100,120 200,160 T400,100 T600,80 T800,40 L800,200 L0,200 Z" fill="url(#chartGradient)"></path>
                <path d="M0,150 Q100,120 200,160 T400,100 T600,80 T800,40" fill="none" stroke="#4d44e3" strokeWidth="3"></path>
              </svg>
              <div className="flex justify-between w-full mt-2 absolute bottom-[-24px] text-[10px] text-on-surface-variant opacity-60 font-bold">
                <span>Jan</span><span>Mar</span><span>May</span>
              </div>
            </div>
            <div className="h-4" />
          </div>
        </div>

      </div>
    </div>
  );
}