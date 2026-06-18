"use client";

import { useState } from "react";
import Image from "next/image";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://placeholder-url.supabase.co";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "placeholder-key";

const supabase = createClient(supabaseUrl, supabaseAnonKey);

export default function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function updatePassword() {
    setError("");
    setSuccess("");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    const { error } = await supabase.auth.updateUser({
      password,
    });

    if (error) {
      setError(error.message);
      return;
    }

    setSuccess("Password updated successfully!");

    setTimeout(() => {
      window.location.href = "/login";
    }, 1500);
  }

  return (
    <main className="min-h-screen relative overflow-hidden bg-gradient-to-tr from-[#f3f6ff] via-slate-50 to-[#e8efff] flex items-center justify-center p-4">
      {/* Decorative Blob Backgrounds */}
      <div className="absolute top-[-10%] right-[-10%] w-[35vw] h-[35vw] rounded-full bg-brand-blue/5 blur-[80px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-blue-300/10 blur-[90px] pointer-events-none" />

      <div className="w-full max-w-md bg-white border border-slate-100 rounded-[32px] p-8 shadow-xl shadow-slate-100/80 z-10">
        
        {/* BACK TO LOGIN */}
        <div className="w-full flex justify-start mb-6">
          <a
            href="/login"
            className="text-xs font-semibold text-slate-400 hover:text-brand-blue flex items-center gap-1.5 transition-colors"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Login
          </a>
        </div>

        {/* LOGO HEADER */}
        <div className="flex flex-col items-center text-center mb-8 border-b border-slate-100 pb-6">
          <div className="p-1 rounded-2xl bg-gradient-to-tr from-brand-blue to-blue-400 shadow-md shadow-brand-blue/15 mb-3">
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
            Reset Password
          </h1>
          <p className="text-slate-400 mt-1 text-xs">
            Choose a strong new password for your account
          </p>
        </div>

        <div className="space-y-4">
          <input
            type="password"
            placeholder="New Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-2xl border border-slate-200 hover:border-slate-300 bg-slate-50/30 focus:bg-white p-3.5 text-sm"
          />

          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full rounded-2xl border border-slate-200 hover:border-slate-300 bg-slate-50/30 focus:bg-white p-3.5 text-sm"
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

          <button
            onClick={updatePassword}
            className="w-full rounded-2xl bg-brand-blue hover:bg-brand-blue-hover text-white py-3.5 font-bold shadow-lg shadow-brand-blue/20 hover:shadow-brand-blue/35 transition-all text-sm transform active:scale-[0.99]"
          >
            Change Password
          </button>
        </div>
      </div>
    </main>
  );
}