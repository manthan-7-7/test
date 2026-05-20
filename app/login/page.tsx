"use client";

import { useState } from "react";
import Image from "next/image";
import {
  registerStudent,
  loginStudent,
  loginTeacher,
} from "@/actions/auth";

export default function LoginPage() {
  const [role, setRole] = useState("student");
  const [studentType, setStudentType] = useState("new");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  return (
    <main className="min-h-screen relative overflow-hidden bg-gradient-to-tr from-[#f3f6ff] via-slate-50 to-[#e8efff] flex items-center justify-center p-4">
      {/* Decorative Blob Backgrounds */}
      <div className="absolute top-[-10%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-brand-blue/5 blur-[80px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[45vw] h-[45vw] rounded-full bg-blue-300/10 blur-[90px] pointer-events-none" />

      <div className="w-full max-w-lg bg-white border border-slate-100 rounded-[32px] p-6 sm:p-8 shadow-xl shadow-slate-100/80 z-10">
        
        {/* ROLE SELECTOR AT TOP RIGHT */}
        <div className="w-full flex justify-between items-center mb-6">
          <a
            href="/"
            className="text-xs font-semibold text-slate-400 hover:text-brand-blue flex items-center gap-1.5 transition-colors"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Home
          </a>
          <div className="relative">
            <select
              value={role}
              onChange={(e) => {
                setRole(e.target.value);
                setError("");
                setSuccess("");
              }}
              className="rounded-xl border border-slate-200 bg-white pl-3 pr-8 py-1.5 text-xs font-bold text-slate-700 shadow-sm focus:border-brand-blue focus:ring-1 focus:ring-brand-blue/10 cursor-pointer appearance-none transition-all"
            >
              <option value="student">Student Portal</option>
              <option value="teacher">Teacher Portal</option>
              <option value="admin">Admin Portal</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-500">
              <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
            </div>
          </div>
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
    </main>
  );
}