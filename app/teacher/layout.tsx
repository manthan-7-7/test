"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import ThemeToggle from "@/components/ThemeToggle";

export default function TeacherLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [teacherInfo, setTeacherInfo] = React.useState({ name: "Dr. Elena Vance", email: "" });
  const [authorized, setAuthorized] = React.useState(false);

  React.useEffect(() => {
    const userStr = localStorage.getItem("user");
    if (!userStr) {
      router.push("/login");
      return;
    }
    try {
      const user = JSON.parse(userStr);
      if (user.role !== "teacher") {
        router.push("/login");
      } else {
        setTeacherInfo({
          name: user.name || "Teacher",
          email: user.email || ""
        });
        setAuthorized(true);
      }
    } catch (e) {
      router.push("/login");
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    router.push("/login");
  };

  if (!authorized) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  const navItems = [
    { name: "Dashboard", href: "/teacher", icon: "dashboard" },
    { name: "Live Class Scheduler", href: "/teacher/schedule-class", icon: "schedule" },
    { name: "Meeting & Whiteboard", href: "/teacher/meeting", icon: "co_present" },
    { name: "AI Diagnostics", href: "/teacher/ai-diagnostics", icon: "troubleshoot" },
    { name: "Classes Calendar", href: "/teacher/calendar", icon: "calendar_month" },
    { name: "Assignments & Quizzes", href: "/teacher/assignments", icon: "assignment" },
    { name: "Study Materials", href: "/teacher/study-materials", icon: "menu_book" },
    { name: "Student Enrollment", href: "/teacher/enrollment", icon: "person_add" },
    { name: "Recorded Classes", href: "/teacher/recorded-classes", icon: "video_library" },
    { name: "Support Center", href: "/teacher/support", icon: "contact_support" },
    { name: "Settings", href: "/teacher/settings", icon: "settings" },
  ];

  const isRoomPage = pathname.includes("/meeting/room");

  if (isRoomPage && authorized) {
    return (
      <div className="teacher-theme min-h-screen bg-background text-on-surface">
        {children}
      </div>
    );
  }

  return (
    <div className="teacher-theme min-h-screen bg-background text-on-surface">
      {/* Sidebar Component - Desktop */}
      <aside className="fixed left-8 top-8 bottom-8 w-[280px] rounded-[2rem] bg-white border border-outline-variant/30 shadow-[40px_0_40px_rgba(70,72,212,0.02)] flex flex-col py-10 z-50 hidden lg:flex">
        <Link href="/teacher" className="px-8 py-4 mb-6 flex items-center gap-3.5 group cursor-pointer text-decoration-none">
          <div className="p-2 bg-white rounded-2xl shadow-md border border-slate-100 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-200">
            <img
              src="/logo.jpg"
              alt="Vedaleo Logo"
              className="w-9 h-9 object-contain rounded-xl"
            />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-primary tracking-tight font-headline leading-none group-hover:text-primary/80 transition-colors">
              Vedaleo
            </h1>
            <p className="text-[9px] font-bold uppercase tracking-wider text-secondary mt-1.5">
              Teacher Console
            </p>
          </div>
        </Link>

        {/* Navigation list */}
        <nav className="flex-grow overflow-y-auto px-4 space-y-1.5 scrollbar-thin">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-4 px-5 py-3 rounded-2xl transition-all duration-200 text-sm font-semibold ${
                  isActive
                    ? "text-primary font-bold bg-primary/10 border-l-4 border-primary"
                    : "text-on-surface-variant hover:bg-surface-container hover:text-primary"
                }`}
              >
                <span
                  className="material-symbols-outlined text-[20px]"
                  style={isActive ? { fontVariationSettings: "'FILL' 1" } : undefined}
                >
                  {item.icon}
                </span>
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Profile / Logout Footer */}
        <div className="px-6 mt-6 pt-4 border-t border-outline-variant/20 space-y-4">
          <div className="flex items-center gap-3">
            <img
              alt="Dr. Elena Vance"
              className="w-10 h-10 rounded-full border-2 border-primary/20 object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDeDVDIm94g-wOUcyZ7qzAKI3O5cRrFQrsViZfC37Wx2Mz7XM6eI94ipWyzcLu5RHDFmj0rQU2jIHgkVGoMzwdlANIDaSuWYw80hM_Cmz7FGFddiLpBScoAS94xvPMYOL0O7NhUKUdp3-fCW7S9np4NxNM5i1MDZqUMZkIcTn2wvwVFl_Awck-32OOsZtsUmeg-ZBeMaKsJ5lpO6VjBmR2ATUGhAb-JnkTPypKLl8iGSN7Kw95pIJnm1wSnUKz9YjXtpkjJ_pkOKQ"
            />
            <div className="overflow-hidden">
              <h4 className="font-bold text-sm text-on-surface truncate">{teacherInfo.name}</h4>
              <p className="text-[11px] text-on-surface-variant/70 font-medium truncate">
                Instructor
              </p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="w-full py-3 rounded-2xl bg-error/5 hover:bg-error/10 text-error font-bold transition-all text-xs flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-[16px]">logout</span>
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Container */}
      <div className="lg:ml-[320px] min-h-screen flex flex-col pb-24 lg:pb-8">
        {/* Top Header */}
        <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl h-24 flex justify-between items-center px-6 md:px-12 w-full border-b border-outline-variant/20">
          {/* Logo visible on Mobile/Tablet */}
          <Link href="/teacher" className="flex items-center gap-3 lg:hidden cursor-pointer group text-decoration-none">
            <div className="p-1 bg-white rounded-xl shadow border border-slate-100 flex items-center justify-center shrink-0">
              <img
                src="/logo.jpg"
                alt="Vedaleo Logo"
                className="w-8 h-8 object-contain rounded-lg"
              />
            </div>
            <span className="text-xl font-extrabold text-primary tracking-tight">
              Vedaleo
            </span>
          </Link>

          {/* Search bar - hidden on mobile */}
          <div className="hidden sm:flex items-center bg-surface-container/50 px-4 py-2.5 rounded-full w-96 border border-outline-variant/10 focus-within:ring-2 focus-within:ring-primary/20 transition-all">
            <span className="material-symbols-outlined text-on-surface-variant mr-3">search</span>
            <input
              className="bg-transparent border-none outline-none focus:ring-0 w-full text-sm font-semibold text-on-surface"
              placeholder="Search classrooms, students..."
              type="text"
            />
          </div>

          {/* Teacher quick information indicators */}
          <div className="flex items-center gap-4 md:gap-6 ml-auto">
            {/* Term indicator */}
            <div className="self-center px-4 py-2 bg-primary-fixed/20 text-primary text-xs font-bold rounded-xl border border-primary/10">
              Active Term: Fall 2026
            </div>

            {/* Notification triggers */}
            <button className="relative text-on-surface-variant hover:text-primary transition-colors p-2.5 rounded-full hover:bg-surface-container">
              <span className="material-symbols-outlined text-[24px]">notifications</span>
              <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full"></span>
            </button>
 
            <ThemeToggle />

            {/* Profile trigger */}
            <div
              onClick={() => router.push("/teacher/profile")}
              className="w-11 h-11 rounded-full overflow-hidden border-2 border-primary/15 shadow-md cursor-pointer hover:scale-105 active:scale-95 transition-all"
            >
              <img
                alt="Elena Vance"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDeDVDIm94g-wOUcyZ7qzAKI3O5cRrFQrsViZfC37Wx2Mz7XM6eI94ipWyzcLu5RHDFmj0rQU2jIHgkVGoMzwdlANIDaSuWYw80hM_Cmz7FGFddiLpBScoAS94xvPMYOL0O7NhUKUdp3-fCW7S9np4NxNM5i1MDZqUMZkIcTn2wvwVFl_Awck-32OOsZtsUmeg-ZBeMaKsJ5lpO6VjBmR2ATUGhAb-JnkTPypKLl8iGSN7Kw95pIJnm1wSnUKz9YjXtpkjJ_pkOKQ"
              />
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="px-6 md:px-12 py-8 w-full flex-grow">
          {children}
        </main>
      </div>

      {/* Mobile Navigation Dock */}
      <nav className="fixed bottom-0 left-0 right-0 h-20 bg-white/95 backdrop-blur-2xl border-t border-outline-variant/30 flex justify-around items-center px-6 lg:hidden z-50 shadow-lg">
        {navItems.slice(0, 4).map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex flex-col items-center gap-1 text-xs font-bold transition-all ${
                isActive ? "text-primary scale-105" : "text-on-surface-variant/60"
              }`}
            >
              <span
                className="material-symbols-outlined text-[26px]"
                style={isActive ? { fontVariationSettings: "'FILL' 1" } : undefined}
              >
                {item.icon}
              </span>
              <span className="text-[10px]">{item.name.split(" ")[0]}</span>
            </Link>
          );
        })}
        <button
          onClick={handleLogout}
          className="flex flex-col items-center gap-1 text-xs font-bold text-error/60"
        >
          <span className="material-symbols-outlined text-[26px]">logout</span>
          <span className="text-[10px]">Logout</span>
        </button>
      </nav>
    </div>
  );
}
