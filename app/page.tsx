import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Vedaleo LMS - AI Powered K-12 Learning Platform",
  description: "Accelerate K-12 education with Vedaleo, the advanced AI-powered Learning Management System for students, teachers, and administrators.",
};

export default function Home() {
  return (
    <main className="min-h-screen relative overflow-hidden bg-gradient-to-tr from-[#f3f6ff] via-white to-[#e8efff] flex flex-col justify-between p-6 sm:p-12">
      {/* Decorative Blur Background Blobs */}
      <div className="absolute top-[-20%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-brand-blue/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-blue-300/10 blur-[100px] pointer-events-none" />

      {/* Header Bar */}
      <header className="w-full max-w-7xl mx-auto flex items-center justify-between z-10">
        <div className="flex items-center gap-3">
          <div className="p-1.5 bg-white rounded-xl shadow-md border border-slate-100 flex items-center justify-center">
            <Image
              src="/logo.jpg"
              alt="Vedaleo Logo"
              width={32}
              height={32}
              className="object-contain rounded-md"
            />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-800">
            Vedaleo
          </span>
        </div>
        <a
          href="/login"
          id="btn-header-login"
          className="bg-white hover:bg-slate-50 text-slate-700 font-medium px-5 py-2 rounded-xl text-sm border border-slate-200/80 shadow-sm transition-all duration-200 hover:shadow"
        >
          Sign In
        </a>
      </header>

      {/* Hero Section */}
      <section className="flex-1 flex flex-col items-center justify-center text-center max-w-4xl mx-auto my-12 z-10">
        {/* Glowing Logo Wrapper */}
        <div className="relative inline-block p-1 rounded-3xl bg-gradient-to-tr from-brand-blue to-blue-400 shadow-xl shadow-brand-blue/20 mb-8 transform hover:scale-[1.03] transition-transform duration-300">
          <div className="bg-white p-5 rounded-[22px] flex items-center justify-center shadow-inner">
            <Image
              src="/logo.jpg"
              alt="Vedaleo Logo Logo"
              width={90}
              height={90}
              className="object-contain rounded-lg"
              priority
            />
          </div>
        </div>

        {/* Title */}
        <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
          Welcome to <span className="bg-gradient-to-r from-brand-blue to-blue-600 bg-clip-text text-transparent">Vedaleo</span>
        </h1>

        {/* Subtitle */}
        <p className="text-slate-500 text-lg sm:text-xl max-w-2xl mx-auto mt-6 leading-relaxed">
          The next-generation AI Powered K-12 Learning Platform. Beautifully built to connect students, teachers, and administrators in a single collaborative ecosystem.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-10 w-full sm:w-auto">
          <a
            href="/login"
            id="btn-enter-portal"
            className="w-full sm:w-auto inline-flex items-center justify-center bg-brand-blue hover:bg-brand-blue-hover text-white px-8 py-4 rounded-2xl font-semibold shadow-lg shadow-brand-blue/25 hover:shadow-brand-blue/35 transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 text-base"
          >
            Enter Portal
            <svg className="w-5 h-5 ml-2 -mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
          <a
            href="#features"
            id="btn-learn-more"
            className="w-full sm:w-auto inline-flex items-center justify-center bg-white/80 backdrop-blur hover:bg-white text-slate-600 px-8 py-4 rounded-2xl font-semibold border border-slate-200 shadow-sm transition-all duration-200 text-base"
          >
            Learn More
          </a>
        </div>
      </section>

      {/* Highlights Grid */}
      <section id="features" className="w-full max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6 z-10 pt-8 border-t border-slate-200/50">
        <div className="bg-white/70 backdrop-blur-md p-6 rounded-2xl border border-white/60 shadow-sm transition-all duration-200 hover:shadow-md hover:bg-white">
          <div className="w-10 h-10 rounded-xl bg-brand-blue/10 flex items-center justify-center text-brand-blue mb-4">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <h3 className="font-bold text-slate-800 text-base">AI-Powered Learning</h3>
          <p className="text-slate-500 text-sm mt-2 leading-relaxed">
            Tailored learning paths and intelligent virtual guidance for comprehensive K-12 support.
          </p>
        </div>

        <div className="bg-white/70 backdrop-blur-md p-6 rounded-2xl border border-white/60 shadow-sm transition-all duration-200 hover:shadow-md hover:bg-white">
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-600 mb-4">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          </div>
          <h3 className="font-bold text-slate-800 text-base">Teacher Orchestration</h3>
          <p className="text-slate-500 text-sm mt-2 leading-relaxed">
            Powerful tools for teachers to assign homework, track attendance, and monitor performance in real-time.
          </p>
        </div>

        <div className="bg-white/70 backdrop-blur-md p-6 rounded-2xl border border-white/60 shadow-sm transition-all duration-200 hover:shadow-md hover:bg-white">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-600 mb-4">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <h3 className="font-bold text-slate-800 text-base">Deep Analytics</h3>
          <p className="text-slate-500 text-sm mt-2 leading-relaxed">
            Advanced reports, metrics, and progress logs for parents and administrators.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full max-w-7xl mx-auto text-center mt-12 text-slate-400 text-xs sm:text-sm z-10 border-t border-slate-200/30 pt-6">
        © {new Date().getFullYear()} Vedaleo. All rights reserved. Made for excellence in education.
      </footer>
    </main>
  );
}