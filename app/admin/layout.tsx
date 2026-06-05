"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import ThemeToggle from "@/components/ThemeToggle";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [authorized, setAuthorized] = React.useState(false);

  React.useEffect(() => {
    const userStr = localStorage.getItem("user");
    if (!userStr) {
      router.push("/login");
      return;
    }
    try {
      const user = JSON.parse(userStr);
      if (user.role !== "admin") {
        router.push("/login");
      } else {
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
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-brand-blue"></div>
      </div>
    );
  }

  const navItems = [
    { name: "Executive Overview", href: "/admin", icon: "dashboard" },
    { name: "Course Management", href: "/admin/courses", icon: "menu_book" },
    { name: "Teacher Management", href: "/admin/teacher-management", icon: "person_celebrate" },
    { name: "Student Data", href: "/admin/student-management", icon: "group" },
    { name: "Quiz History", href: "/admin/quiz-history", icon: "history" },
    { name: "Teacher Performance", href: "/admin/teacher-performance", icon: "analytics" },
    { name: "Feedback", href: "/admin/feedback", icon: "rate_review" },
    { name: "Payments", href: "/admin/payments", icon: "payments" },
    { name: "Financial Statements", href: "/admin/finance", icon: "account_balance" },
    { name: "Student Progress", href: "/admin/student-progress", icon: "trending_up" },
    { name: "Help Center", href: "/admin/support", icon: "help" },
    { name: "Admin Profile", href: "/admin/profile", icon: "settings" },
  ];

  return (
    <div className="admin-theme min-h-screen bg-background text-on-surface">
      {/* Sidebar Component - Desktop */}
      <aside className="h-screen w-64 fixed left-0 top-0 border-r border-white/40 shadow-[40px_0_40px_rgba(77,68,227,0.04)] bg-white/70 backdrop-blur-xl z-50 flex flex-col py-8 hidden lg:flex">
        <Link href="/admin" className="flex items-center gap-3 px-6 mb-10 group cursor-pointer text-decoration-none">
          <div className="p-1.5 bg-white rounded-xl shadow-md border border-slate-100 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-200">
            <img
              src="/logo.jpg"
              alt="Vedaleo Logo"
              className="w-8 h-8 object-contain rounded-md"
            />
          </div>
          <div>
            <h1 className="font-headline text-xl font-bold text-primary leading-none group-hover:text-primary/80 transition-colors">
              Vedaleo
            </h1>
            <p className="font-label-md text-[10px] text-on-surface-variant opacity-70 mt-1 uppercase font-semibold tracking-wider">
              Admin Console
            </p>
          </div>
        </Link>

        {/* Dynamic Sidebar Links */}
        <nav className="flex-1 space-y-1 overflow-y-auto scrollbar-none px-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3.5 transition-all duration-300 rounded-xl text-sm font-semibold ${
                  isActive
                    ? "text-primary border-l-4 border-primary bg-primary/5 font-bold"
                    : "text-on-surface-variant hover:text-primary hover:bg-white/50"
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

        {/* Quick Report & Logout Footer */}
        <div className="px-4 mt-4 space-y-4 pt-4 border-t border-outline-variant/20">
          <button
            onClick={handleLogout}
            className="w-full py-3.5 bg-error/5 hover:bg-error/10 text-error rounded-xl font-semibold text-xs flex items-center justify-center gap-2 transition-transform active:scale-95"
          >
            <span className="material-symbols-outlined text-[16px]">logout</span>
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Container */}
      <div className="lg:ml-64 min-h-screen flex flex-col pb-24 lg:pb-8">
        {/* Top Header */}
        <header className="sticky top-0 z-40 bg-white/70 backdrop-blur-xl border-b border-white/40 shadow-[0_4px_30px_rgba(0,0,0,0.02)] h-20 flex justify-between items-center px-6 md:px-8">
          {/* Logo visible on Mobile/Tablet */}
          <Link href="/admin" className="flex items-center gap-2.5 lg:hidden cursor-pointer group text-decoration-none">
            <div className="p-1 bg-white rounded-lg shadow border border-slate-100 flex items-center justify-center shrink-0">
              <img
                src="/logo.jpg"
                alt="Vedaleo Logo"
                className="w-6 h-6 object-contain rounded"
              />
            </div>
            <span className="text-lg font-bold text-primary font-headline">
              Vedaleo Admin
            </span>
          </Link>

          {/* Search bar */}
          <div className="hidden sm:flex items-center bg-surface-container/50 px-4 py-2 rounded-full w-96 border border-outline-variant/10 focus-within:ring-2 focus-within:ring-primary/20 transition-all">
            <span className="material-symbols-outlined text-on-surface-variant mr-3 text-[18px]">
              search
            </span>
            <input
              className="bg-transparent border-none outline-none focus:ring-0 w-full text-xs font-semibold text-on-surface"
              placeholder="Search reports or analytics..."
              type="text"
            />
          </div>

          {/* User Widget */}
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-surface-container-highest/50 rounded-full transition-all text-on-surface-variant">
              <span className="material-symbols-outlined text-[20px]">notifications</span>
            </button>
            <ThemeToggle />

            <div className="h-8 w-px bg-outline-variant/30 mx-2 hidden sm:block"></div>

            <div
              onClick={() => router.push("/admin/profile")}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <div className="text-right hidden sm:block">
                <p className="font-semibold text-xs leading-none text-on-surface group-hover:text-primary transition-colors">
                  Progyadipta
                </p>
                <p className="text-[10px] text-on-surface-variant opacity-70 mt-0.5">
                  Administrator
                </p>
              </div>
              <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary/20 shadow-sm transition-all group-hover:scale-105">
                <img
                  alt="Administrator Profile"
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCVgimFIWmL_H3qj3BvhNKa2xoUMYCbVpyeWfSkEGY4C_BEqVcvkONDcf2By6NkvxpjljphabVmgXm7bsOL-EejUORkdH3LXPPTyz7qyZmUZ7nr80QMQmYYAtNkW2PdISAg4BQhROP57DxV6F9RRemaS5mfK0M3YfF3mSsXFk6dAdgTMthiURMPuhtFo7bfQ8z9Yl67gxq-bPTD6TMQHUWOhyqftu2Kk6POSzTOoIbF3frSJeBD3009UcDvd4CsMI0x2e-1WKXeeczs"
                />
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="px-6 md:px-8 py-8 w-full flex-grow">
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
