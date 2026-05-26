"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter, usePathname } from "next/navigation";

import {
  LayoutDashboard,
  BookOpen,
  Trophy,
  Video,
  LogOut,
  HelpCircle,
} from "lucide-react";

export default function Sidebar() {
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = () => {
    localStorage.removeItem("user");
    router.push("/login");
  };

  const navItems = [
    {
      name: "Dashboard",
      icon: LayoutDashboard,
      href: "/student/dashboard",
    },
    {
      name: "My Subjects",
      icon: BookOpen,
      href: "/student/subjects",
    },
    {
      name: "Live Classes",
      icon: Video,
      href: "/student/live-classes",
    },
    {
      name: "Gamification",
      icon: Trophy,
      href: "/student/gamification",
    },
  ];

  return (
    <aside className="w-64 bg-white border-r border-slate-200 min-h-screen flex flex-col justify-between shadow-sm">

      {/* TOP */}
      <div>

        {/* LOGO */}
        <div className="px-6 py-6 border-b border-slate-100 flex items-center gap-3">
          <Image
            src="/logo.jpg"
            alt="Vedaleo"
            width={42}
            height={42}
            className="rounded-xl"
          />

          <div>
            <h1 className="text-2xl font-bold text-blue-700">
              Vedaleo
            </h1>

            <p className="text-xs text-slate-500">
              Academic Assistant
            </p>
          </div>
        </div>

        {/* NAVIGATION */}
        <nav className="p-4 space-y-2">

          {navItems.map((item) => {
            const Icon = item.icon;

            const active = pathname === item.href;

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-200 font-medium
                  
                  ${
                    active
                      ? "bg-blue-600 text-white shadow-md"
                      : "text-slate-600 hover:bg-slate-100"
                  }
                `}
              >
                <Icon size={20} />

                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* BOTTOM */}
      <div className="p-4 space-y-2 border-t border-slate-100">

        {/* HELP */}
        <button
          className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-slate-600 hover:bg-slate-100 transition-all"
        >
          <HelpCircle size={20} />

          <span>Help</span>
        </button>

        {/* LOGOUT */}
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-red-500 hover:bg-red-50 transition-all"
        >
          <LogOut size={20} />

          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}