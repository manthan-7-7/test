import Sidebar from "@/components/Sidebar";
import { Users, ClipboardList, BookOpen } from "lucide-react";

export default function TeacherDashboard() {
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
              Teacher Dashboard
            </h1>
            <p className="text-slate-500 mt-1.5 text-sm sm:text-base">
              Manage classes, review active student assignments, and track grades.
            </p>
          </div>
          
          {/* Accent Badge */}
          <div className="self-start sm:self-center px-4 py-2 bg-brand-blue-light text-brand-blue text-xs font-bold rounded-xl border border-brand-blue/10">
            Subject: Mathematics & Science
          </div>
        </div>

        {/* METRICS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {/* TOTAL STUDENTS */}
          <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm flex items-center gap-5 hover:shadow-md transition-shadow">
            <div className="p-4 bg-brand-blue-light text-brand-blue rounded-2xl">
              <Users size={26} className="stroke-[2.2]" />
            </div>
            <div>
              <h2 className="text-slate-400 text-xs font-bold uppercase tracking-wider">
                Total Undergraduates
              </h2>
              <p className="text-3xl font-extrabold text-slate-800 mt-1">
                56
              </p>
              <span className="text-[11px] text-brand-blue font-semibold bg-brand-blue-light px-2 py-0.5 rounded-md mt-1.5 inline-block">
                All Portals Active
              </span>
            </div>
          </div>

          {/* TOTAL ASSIGNMENTS */}
          <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm flex items-center gap-5 hover:shadow-md transition-shadow">
            <div className="p-4 bg-blue-500/10 text-blue-600 rounded-2xl">
              <ClipboardList size={26} className="stroke-[2.2]" />
            </div>
            <div>
              <h2 className="text-slate-400 text-xs font-bold uppercase tracking-wider">
                Assignments Issued
              </h2>
              <p className="text-3xl font-extrabold text-slate-800 mt-1">
                14
              </p>
              <span className="text-[11px] text-amber-600 font-semibold bg-amber-50 px-2 py-0.5 rounded-md mt-1.5 inline-block">
                4 Pending Evaluation
              </span>
            </div>
          </div>

          {/* ACTIVE CLASSES */}
          <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm flex items-center gap-5 hover:shadow-md transition-shadow">
            <div className="p-4 bg-indigo-500/10 text-indigo-600 rounded-2xl">
              <BookOpen size={26} className="stroke-[2.2]" />
            </div>
            <div>
              <h2 className="text-slate-400 text-xs font-bold uppercase tracking-wider">
                Active Classes
              </h2>
              <p className="text-3xl font-extrabold text-slate-800 mt-1">
                6
              </p>
              <span className="text-[11px] text-emerald-600 font-semibold bg-emerald-50 px-2 py-0.5 rounded-md mt-1.5 inline-block">
                Term 1 Syllabi Complete
              </span>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}