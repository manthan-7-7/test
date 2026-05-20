import Image from "next/image";
import { LayoutDashboard, Users, BookOpen, LogOut } from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white border-r border-slate-100 min-h-screen p-6 flex flex-col justify-between shadow-sm z-20">
      <div>
        {/* Sidebar Header with Logo */}
        <div className="mb-10 flex items-center gap-3">
          <div className="p-1 bg-white rounded-xl shadow border border-slate-100 flex items-center justify-center">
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

        {/* Sidebar Navigation */}
        <nav className="space-y-1.5">
          <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-brand-blue-light text-brand-blue font-semibold cursor-pointer transition-all">
            <LayoutDashboard size={20} className="stroke-[2.5]" />
            <span>Dashboard</span>
          </div>

          <div className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-500 hover:bg-brand-blue-light hover:text-brand-blue font-medium cursor-pointer transition-all duration-200 group">
            <Users size={20} className="group-hover:stroke-[2.5] transition-all" />
            <span>Students</span>
          </div>

          <div className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-500 hover:bg-brand-blue-light hover:text-brand-blue font-medium cursor-pointer transition-all duration-200 group">
            <BookOpen size={20} className="group-hover:stroke-[2.5] transition-all" />
            <span>Classes</span>
          </div>
        </nav>
      </div>

      {/* Sidebar Footer with Log Out */}
      <div>
        <a
          href="/login"
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 hover:font-semibold cursor-pointer transition-all duration-200 group"
        >
          <LogOut size={20} className="group-hover:translate-x-[-2px] transition-transform" />
          <span>Log Out</span>
        </a>
      </div>
    </aside>
  );
}