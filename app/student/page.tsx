import Sidebar from "@/components/Sidebar";
import { CalendarCheck, FileText, Trophy } from "lucide-react";

export default function StudentDashboard() {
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
              Student Dashboard
            </h1>
            <p className="text-slate-500 mt-1.5 text-sm sm:text-base">
              Welcome back, student! Check your grades, classes, and pending tasks.
            </p>
          </div>
          
          {/* Accent Badge */}
          <div className="self-start sm:self-center px-4 py-2 bg-brand-blue-light text-brand-blue text-xs font-bold rounded-xl border border-brand-blue/10">
            Current Grade: 10th Standard
          </div>
        </div>

        {/* STATS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {/* ATTENDANCE CARD */}
          <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm flex items-center gap-5 hover:shadow-md transition-shadow">
            <div className="p-4 bg-brand-blue-light text-brand-blue rounded-2xl">
              <CalendarCheck size={26} className="stroke-[2.2]" />
            </div>
            <div>
              <h2 className="text-slate-400 text-xs font-bold uppercase tracking-wider">
                Overall Attendance
              </h2>
              <p className="text-3xl font-extrabold text-slate-800 mt-1">
                92%
              </p>
              <span className="text-[11px] text-emerald-600 font-semibold bg-emerald-50 px-2 py-0.5 rounded-md mt-1.5 inline-block">
                On Track
              </span>
            </div>
          </div>

          {/* ASSIGNMENTS CARD */}
          <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm flex items-center gap-5 hover:shadow-md transition-shadow">
            <div className="p-4 bg-blue-500/10 text-blue-600 rounded-2xl">
              <FileText size={26} className="stroke-[2.2]" />
            </div>
            <div>
              <h2 className="text-slate-400 text-xs font-bold uppercase tracking-wider">
                Active Assignments
              </h2>
              <p className="text-3xl font-extrabold text-slate-800 mt-1">
                8
              </p>
              <span className="text-[11px] text-amber-600 font-semibold bg-amber-50 px-2 py-0.5 rounded-md mt-1.5 inline-block">
                3 Due This Week
              </span>
            </div>
          </div>

          {/* PERFORMANCE CARD */}
          <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm flex items-center gap-5 hover:shadow-md transition-shadow">
            <div className="p-4 bg-indigo-500/10 text-indigo-600 rounded-2xl">
              <Trophy size={26} className="stroke-[2.2]" />
            </div>
            <div>
              <h2 className="text-slate-400 text-xs font-bold uppercase tracking-wider">
                Academic Standing
              </h2>
              <p className="text-3xl font-extrabold text-slate-800 mt-1">
                A+
              </p>
              <span className="text-[11px] text-brand-blue font-semibold bg-brand-blue-light px-2 py-0.5 rounded-md mt-1.5 inline-block">
                Top 5% of Class
              </span>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}