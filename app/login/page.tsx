"use client";

import { useState } from "react";
import Image from "next/image";
import {
  registerStudent,
  loginStudent,
  loginTeacher,
} from "@/actions/auth";

export default function LoginPage() {
  const [role, setRole] = useState("");
  const [studentType, setStudentType] = useState("new");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  return (
    <main className="min-h-screen relative overflow-hidden bg-gradient-to-tr from-[#f3f6ff] via-slate-50 to-[#e8efff] flex items-center justify-center p-4 sm:p-8">
      {/* Decorative Blob Backgrounds */}
      <div className="absolute top-[-10%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-brand-blue/5 blur-[80px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[45vw] h-[45vw] rounded-full bg-blue-300/10 blur-[90px] pointer-events-none" />

      {role === "" ? (
        <div className="w-full max-w-5xl z-10 space-y-8 animate-fade-in">
          {/* Header Area */}
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="p-1 rounded-3xl bg-gradient-to-tr from-brand-blue to-blue-400 shadow-xl shadow-brand-blue/20 mb-1 transform hover:rotate-6 transition-transform duration-300">
              <div className="bg-white p-4 rounded-[22px] flex items-center justify-center">
                <Image
                  src="/logo.jpg"
                  alt="Vedaleo Logo"
                  width={64}
                  height={64}
                  className="object-contain rounded-lg"
                  priority
                />
              </div>
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
              Welcome to <span className="bg-gradient-to-r from-brand-blue to-blue-600 bg-clip-text text-transparent">Vedaleo Portal</span>
            </h1>
            <p className="text-slate-500 max-w-xl text-sm sm:text-base font-medium">
              Select your destination below to sign in or create an account. Experienced learning starts here.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
            {/* Student Card */}
            <div
              onClick={() => setRole("student")}
              className="group relative cursor-pointer overflow-hidden rounded-3xl border border-white/60 bg-white/70 backdrop-blur-xl p-8 shadow-lg shadow-slate-100/50 hover:shadow-brand-blue/15 hover:border-brand-blue/30 hover:bg-white transition-all duration-300 hover:-translate-y-2 flex flex-col justify-between min-h-[350px]"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue/5 rounded-bl-[100px] group-hover:bg-brand-blue/10 transition-colors duration-300" />
              <div className="space-y-6">
                <div className="w-14 h-14 rounded-2xl bg-brand-blue/10 flex items-center justify-center text-brand-blue group-hover:scale-110 transition-transform duration-300 shadow-sm border border-brand-blue/5">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                  </svg>
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-slate-800 group-hover:text-brand-blue transition-colors">Student Portal</h3>
                  <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                    Access high-fidelity simulation labs, track interactive syllabus lessons, and claim VedaXP awards on your daily quests.
                  </p>
                </div>
              </div>
              <div className="pt-6 flex items-center text-brand-blue font-bold text-sm gap-1 group-hover:translate-x-1.5 transition-transform duration-300">
                <span>Enter Student Portal</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>

            {/* Teacher Card */}
            <div
              onClick={() => setRole("teacher")}
              className="group relative cursor-pointer overflow-hidden rounded-3xl border border-white/60 bg-white/70 backdrop-blur-xl p-8 shadow-lg shadow-slate-100/50 hover:shadow-brand-blue/15 hover:border-brand-blue/30 hover:bg-white transition-all duration-300 hover:-translate-y-2 flex flex-col justify-between min-h-[350px]"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue/5 rounded-bl-[100px] group-hover:bg-brand-blue/10 transition-colors duration-300" />
              <div className="space-y-6">
                <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-600 group-hover:scale-110 transition-transform duration-300 shadow-sm border border-indigo-500/5">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">Teacher Portal</h3>
                  <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                    Launch video lecture streams, run real-time whiteboard graphics, schedule diagnostic exams, and evaluate classroom rosters.
                  </p>
                </div>
              </div>
              <div className="pt-6 flex items-center text-indigo-600 font-bold text-sm gap-1 group-hover:translate-x-1.5 transition-transform duration-300">
                <span>Enter Teacher Portal</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>

            {/* Admin Card */}
            <div
              onClick={() => setRole("admin")}
              className="group relative cursor-pointer overflow-hidden rounded-3xl border border-white/60 bg-white/70 backdrop-blur-xl p-8 shadow-lg shadow-slate-100/50 hover:shadow-slate-850/15 hover:border-slate-800/30 hover:bg-white transition-all duration-300 hover:-translate-y-2 flex flex-col justify-between min-h-[350px]"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-slate-900/5 rounded-bl-[100px] group-hover:bg-slate-900/10 transition-colors duration-300" />
              <div className="space-y-6">
                <div className="w-14 h-14 rounded-2xl bg-slate-800/10 flex items-center justify-center text-slate-700 group-hover:scale-110 transition-transform duration-300 shadow-sm border border-slate-800/5">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-slate-800 group-hover:text-slate-700 transition-colors">Admin Portal</h3>
                  <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                    Control portal access authorizations, check system-wide health analytics, manage financial metrics, and examine support tickets.
                  </p>
                </div>
              </div>
              <div className="pt-6 flex items-center text-slate-700 font-bold text-sm gap-1 group-hover:translate-x-1.5 transition-transform duration-300">
                <span>Enter Admin Console</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="w-full max-w-lg bg-white border border-slate-100 rounded-[32px] p-6 sm:p-8 shadow-xl shadow-slate-100/80 z-10 animate-scale-up">
          
          {/* TOP BUTTONS */}
          <div className="w-full flex justify-between items-center mb-6">
            <button
              onClick={() => {
                setRole("");
                setError("");
                setSuccess("");
              }}
              className="text-xs font-semibold text-slate-400 hover:text-brand-blue flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Portals
            </button>
            
            <a
              href="/"
              className="text-xs font-semibold text-slate-400 hover:text-brand-blue flex items-center gap-1.5 transition-colors"
            >
              Home
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 5l7 7-7 7m7-7H6" />
              </svg>
            </a>
          </div>

        {/* HEADER SECTION WITH LOGO */}
        <div className="flex flex-col items-center text-center mb-8 border-b border-slate-100 pb-6">
          <div className="p-1 rounded-2xl bg-gradient-to-tr from-brand-blue to-blue-400 shadow-md shadow-brand-blue/15 mb-3.5 transform hover:rotate-3 transition-transform duration-200">
            <div className="bg-white p-3 rounded-[14px] flex items-center justify-center">
              <Image
                src="/logo.jpg"
                alt="Vedaleo Logo"
                width={48}
                height={48}
                className="object-contain rounded-md"
              />
            </div>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
            Vedaleo <span className="bg-gradient-to-r from-brand-blue to-blue-600 bg-clip-text text-transparent">{role.charAt(0).toUpperCase() + role.slice(1)}</span>
          </h1>
          <p className="text-slate-400 mt-1.5 text-xs sm:text-sm">
            AI Powered K-12 Learning Platform
          </p>
        </div>

        {/* ====================== */}
        {/* STUDENT VIEW */}
        {/* ====================== */}
        {role === "student" && (
          <>
            {/* SUB-TABS */}
            <div className="flex gap-2 p-1.5 bg-slate-50 border border-slate-100 rounded-2xl mb-6">
              <button
                onClick={() => setStudentType("new")}
                className={`flex-1 rounded-xl py-2.5 text-sm font-semibold transition-all ${
                  studentType === "new"
                    ? "bg-white text-brand-blue shadow-sm"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                New Student
              </button>
              <button
                onClick={() => setStudentType("existing")}
                className={`flex-1 rounded-xl py-2.5 text-sm font-semibold transition-all ${
                  studentType === "existing"
                    ? "bg-white text-brand-blue shadow-sm"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                Existing Student
              </button>
            </div>

            {/* NEW STUDENT REGISTRATION */}
            {studentType === "new" && (
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  const form = e.currentTarget;
                  const formData = new FormData(form);
                  const password = (form.elements.namedItem("password") as HTMLInputElement).value;
                  const confirmPassword = (form.elements.namedItem("confirmPassword") as HTMLInputElement).value;

                  setError("");
                  setSuccess("");

                  if (password !== confirmPassword) {
                    setError("Passwords do not match");
                    return;
                  }

                  const dob = formData.get("date_of_birth") as string;
                  if (dob) {
                    const birthDate = new Date(dob);
                    const today = new Date();
                    let age = today.getFullYear() - birthDate.getFullYear();
                    const m = today.getMonth() - birthDate.getMonth();
                    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
                      age--;
                    }
                    formData.append("age", age.toString());
                  }

                  const result = await registerStudent(formData);
                  if (result?.error) {
                    setError(result.error);
                  } else {
                    setSuccess("Student account created successfully! Please log in.");
                    setStudentType("existing");
                    form.reset();
                  }
                }}
                className="space-y-4"
              >
                <input
                  name="full_name"
                  placeholder="Full Name"
                  className="w-full rounded-2xl border border-slate-200 hover:border-slate-300 bg-slate-50/30 focus:bg-white p-3 text-sm"
                  required
                />

                <div className="grid grid-cols-2 gap-3">
                  <input
                    name="date_of_birth"
                    type="date"
                    placeholder="Date of Birth"
                    title="Date of Birth"
                    className="w-full rounded-2xl border border-slate-200 hover:border-slate-300 bg-slate-50/30 focus:bg-white p-3 text-sm text-slate-500"
                    required
                  />
                  <input
                    name="class_name"
                    placeholder="Class / Grade"
                    className="w-full rounded-2xl border border-slate-200 hover:border-slate-300 bg-slate-50/30 focus:bg-white p-3 text-sm"
                    required
                  />
                </div>

                <select
                  name="country"
                  className="w-full rounded-2xl border border-slate-200 hover:border-slate-300 bg-slate-50/30 focus:bg-white p-3 text-sm text-slate-700 outline-none cursor-pointer"
                  required
                >
                  <option value="">Select Country</option>
                  <option value="India">India</option>
                  <option value="USA">USA</option>
                  <option value="UK">UK</option>
                  <option value="Canada">Canada</option>
                  <option value="Australia">Australia</option>
                </select>

                <input
                  name="address"
                  placeholder="Address"
                  className="w-full rounded-2xl border border-slate-200 hover:border-slate-300 bg-slate-50/30 focus:bg-white p-3 text-sm"
                  required
                />

                <input
                  name="phone"
                  placeholder="Phone Number"
                  className="w-full rounded-2xl border border-slate-200 hover:border-slate-300 bg-slate-50/30 focus:bg-white p-3 text-sm"
                  required
                />

                <input
                  name="email"
                  type="email"
                  placeholder="Email Address"
                  className="w-full rounded-2xl border border-slate-200 hover:border-slate-300 bg-slate-50/30 focus:bg-white p-3 text-sm"
                  required
                />

                <input
                  name="password"
                  type="password"
                  placeholder="Password"
                  className="w-full rounded-2xl border border-slate-200 hover:border-slate-300 bg-slate-50/30 focus:bg-white p-3 text-sm"
                  required
                />

                <input
                  name="confirmPassword"
                  type="password"
                  placeholder="Confirm Password"
                  className="w-full rounded-2xl border border-slate-200 hover:border-slate-300 bg-slate-50/30 focus:bg-white p-3 text-sm"
                  required
                />

                {error && (
                  <p className="text-red-500 text-xs font-semibold px-1">{error}</p>
                )}

                {success && (
                  <p className="text-green-600 text-xs font-semibold px-1">{success}</p>
                )}

                <button className="w-full rounded-2xl bg-brand-blue hover:bg-brand-blue-hover text-white py-3.5 font-bold shadow-lg shadow-brand-blue/20 hover:shadow-brand-blue/35 transition-all text-sm transform active:scale-[0.99] flex items-center justify-center gap-2">
                  Create Student Account
                </button>
              </form>
            )}

            {/* EXISTING STUDENT LOGIN */}
            {studentType === "existing" && (
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  const form = e.currentTarget;
                  const formData = new FormData(form);

                  setError("");
                  setSuccess("");

                  const result = await loginStudent(formData);
                  if (result?.error) {
                    setError(result.error);
                  } else {
                    localStorage.setItem("user", JSON.stringify(result.user));
                    setSuccess("Login successful! Redirecting...");
                    window.location.href = "/student";
                  }
                }}
                className="space-y-4"
              >
                <input
                  name="email"
                  type="email"
                  placeholder="Email Address"
                  className="w-full rounded-2xl border border-slate-200 hover:border-slate-300 bg-slate-50/30 focus:bg-white p-3 text-sm"
                  required
                />

                <input
                  name="password"
                  type="password"
                  placeholder="Password"
                  className="w-full rounded-2xl border border-slate-200 hover:border-slate-300 bg-slate-50/30 focus:bg-white p-3 text-sm"
                  required
                />

                <div className="flex justify-end px-1">
                  <a href="/reset-password" className="text-xs font-semibold text-brand-blue hover:underline">
                    Forgot Password?
                  </a>
                </div>

                {error && (
                  <p className="text-red-500 text-xs font-semibold px-1">{error}</p>
                )}

                {success && (
                  <p className="text-green-600 text-xs font-semibold px-1">{success}</p>
                )}

                <button className="w-full rounded-2xl bg-brand-blue hover:bg-brand-blue-hover text-white py-3.5 font-bold shadow-lg shadow-brand-blue/20 hover:shadow-brand-blue/35 transition-all text-sm transform active:scale-[0.99]">
                  Student Login
                </button>
              </form>
            )}
          </>
        )}

        {/* ====================== */}
        {/* TEACHER VIEW */}
        {/* ====================== */}
        {role === "teacher" && (
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const form = e.currentTarget;
              const formData = new FormData(form);

              setError("");
              setSuccess("");

              const result = await loginTeacher(formData);
              if (result?.error) {
                setError(result.error);
              } else {
                localStorage.setItem("user", JSON.stringify(result.user));
                setSuccess("Teacher login successful! Redirecting...");
                window.location.href = "/teacher";
              }
            }}
            className="space-y-4"
          >
            <input
              name="email"
              type="email"
              placeholder="Teacher Email"
              className="w-full rounded-2xl border border-slate-200 hover:border-slate-300 bg-slate-50/30 focus:bg-white p-3 text-sm"
              required
            />

            <input
              name="password"
              type="password"
              placeholder="Password"
              className="w-full rounded-2xl border border-slate-200 hover:border-slate-300 bg-slate-50/30 focus:bg-white p-3 text-sm"
              required
            />

            {error && (
              <p className="text-red-500 text-xs font-semibold px-1">{error}</p>
            )}

            {success && (
              <p className="text-green-600 text-xs font-semibold px-1">{success}</p>
            )}

            <button className="w-full rounded-2xl bg-brand-blue hover:bg-brand-blue-hover text-white py-3.5 font-bold shadow-lg shadow-brand-blue/20 hover:shadow-brand-blue/35 transition-all text-sm transform active:scale-[0.99]">
              Teacher Login
            </button>
          </form>
        )}

        {/* ====================== */}
        {/* ADMIN VIEW */}
        {/* ====================== */}
        {role === "admin" && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const form = e.currentTarget;
              const username = (form.elements.namedItem("username") as HTMLInputElement).value;
              const password = (form.elements.namedItem("password") as HTMLInputElement).value;

              setError("");
              setSuccess("");

              if (username !== "Progyadipta" || password !== "Progyadipta@123") {
                setError("Invalid admin credentials");
                return;
              }

              localStorage.setItem(
                "user",
                JSON.stringify({
                  role: "admin",
                  email: "admin@vedaleo.edu",
                  name: "Progyadipta",
                })
              );
              setSuccess("Admin login successful! Redirecting...");
              window.location.href = "/admin";
            }}
            className="space-y-4"
          >
            <input
              name="username"
              placeholder="Admin Username"
              className="w-full rounded-2xl border border-slate-200 hover:border-slate-300 bg-slate-50/30 focus:bg-white p-3 text-sm"
              required
            />

            <input
              name="password"
              type="password"
              placeholder="Password"
              className="w-full rounded-2xl border border-slate-200 hover:border-slate-300 bg-slate-50/30 focus:bg-white p-3 text-sm"
              required
            />

            {error && (
              <p className="text-red-500 text-xs font-semibold px-1">{error}</p>
            )}

            {success && (
              <p className="text-green-600 text-xs font-semibold px-1">{success}</p>
            )}

            <button className="w-full rounded-2xl bg-brand-blue hover:bg-brand-blue-hover text-white py-3.5 font-bold shadow-lg shadow-brand-blue/20 hover:shadow-brand-blue/35 transition-all text-sm transform active:scale-[0.99]">
              Admin Login
            </button>
          </form>
        )}

        </div>
      )}
    </main>
  );
}