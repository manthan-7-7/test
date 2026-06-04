"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import ThemeToggle from "@/components/ThemeToggle";

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [studentInfo, setStudentInfo] = React.useState({ name: "Alex Mercer", email: "" });
  const [authorized, setAuthorized] = React.useState(false);

  React.useEffect(() => {
    const userStr = localStorage.getItem("user");
    if (!userStr) {
      router.push("/login");
      return;
    }
    try {
      const user = JSON.parse(userStr);
      if (user.role !== "student") {
        router.push("/login");
      } else {
        setStudentInfo({
          name: user.name || "Student",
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
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-brand-blue"></div>
      </div>
    );
  }

  const navItems = [
    { name: "Dashboard", href: "/student/dashboard", icon: "dashboard" },
    { name: "Courses", href: "/student/courses", icon: "school" },
    { name: "Live Classes", href: "/student/live-classes", icon: "video_camera_front" },
    { name: "Meeting & Whiteboard", href: "/student/meeting", icon: "co_present" },
    { name: "Gamified Zone", href: "/student/gamification", icon: "sports_esports" },
    { name: "Learning Path", href: "/student/learning-path", icon: "route" },
    { name: "Support Center", href: "/student/support", icon: "contact_support" },
    { name: "Settings", href: "/student/settings", icon: "settings" },
  ];

  const isRoomPage = pathname.includes("/meeting/room");

  if (isRoomPage && authorized) {
    return (
      <div className="student-theme min-h-screen bg-background text-on-surface">
        {children}
      </div>
    );
  }

  return (
    <div className="student-theme min-h-screen bg-background text-on-surface">
      {/* Sidebar Component - Desktop */}
      <aside className="fixed left-8 top-8 bottom-8 w-[300px] rounded-[2rem] bg-white border border-surface-container-high shadow-2xl shadow-primary/5 flex flex-col py-10 z-50 hidden xl:flex">
        <div className="px-10 py-4 mb-8 flex flex-col gap-6">
          <Link href="/student/dashboard" className="flex items-center gap-3.5 group cursor-pointer text-decoration-none">
            <div className="p-2 bg-white rounded-2xl shadow-md border border-slate-100 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-200">
              <img
                src="/logo.jpg"
                alt="Vedaleo Logo"
                className="w-10 h-10 object-contain rounded-xl"
              />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-primary tracking-tight brand-glow leading-none group-hover:text-primary/80 transition-colors">
                Vedaleo
              </h1>
              <p className="text-[9px] text-on-surface-variant/60 font-bold uppercase tracking-wider mt-1.5">
                Scholar Portal
              </p>
            </div>
          </Link>

          {/* Mini profile widget */}
          <div className="flex items-center gap-4 p-4 rounded-2xl bg-surface-container-low border border-outline-variant/20">
            <div className="w-12 h-12 rounded-full border-2 border-primary/10 p-0.5 shrink-0">
              <img
                alt="Student Profile Avatar"
                className="w-full h-full rounded-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD0pj0leJBi-l3aIco0W__LECn5xd3p8MkQLpSaBvrC0ltI80y4BV2zfo-rF2zfBDVyeD7vQgfUgefmE4ilj51o2RBj9_bE9nsK3uialbd8ToZxDNLtrgIBOyY-o6LxeXnkyIBBthk7P0kQC5a06KCJHqVkJBxTS7kMrNzaLb39avcJb0avd_UkZY0nub1GXJB6-DSaDZXkC59gGnx5WCrUF_vhUT-CBP95plUGroPWSwu1R8JMRg2IpzEQTA13dBGoS5OSmjyTj10"
              />
            </div>
            <div>
              <p className="font-label-md text-[14px] text-on-surface">{studentInfo.name}</p>
              <p className="text-[12px] text-on-surface-variant font-medium">Lvl 42 • Top 2%</p>
            </div>
          </div>
        </div>

        {/* NAVIGATION */}
        <nav className="flex-grow px-6 space-y-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-5 px-6 py-4 rounded-2xl transition-all duration-200 font-label-md ${
                  isActive
                    ? "text-primary font-bold bg-primary/10 shadow-sm"
                    : "text-on-surface-variant hover:bg-surface-container hover:text-primary"
                }`}
              >
                <span
                  className="material-symbols-outlined"
                  style={isActive ? { fontVariationSettings: "'FILL' 1" } : undefined}
                >
                  {item.icon}
                </span>
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Quest & Support */}
        <div className="px-8 mt-auto space-y-4">
          <div className="p-5 rounded-2xl bg-surface-container-low border border-primary/5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-primary">
                Daily Quest
              </span>
              <span className="material-symbols-outlined text-secondary text-[18px]">
                bolt
              </span>
            </div>
            <p className="text-on-surface font-semibold text-[13px] leading-tight mb-2">
              Complete 2 Labs Today
            </p>
            <div className="w-full h-1.5 bg-surface-container rounded-full overflow-hidden">
              <div className="h-full bg-primary w-[50%]"></div>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="w-full py-4.5 rounded-2xl border border-error/20 text-error hover:bg-error/5 font-bold transition-all text-label-md flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-[20px]">logout</span>
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Container */}
      <div className="xl:ml-[340px] min-h-screen flex flex-col pb-24 xl:pb-8">
        {/* Top Header */}
        <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-xl h-24 flex justify-between items-center px-6 md:px-12 max-w-[1540px] mx-auto w-full border-b border-surface-container-high/40">
          {/* Logo visible on Mobile/Tablet */}
          {/* Logo visible on Mobile/Tablet */}
          <Link href="/student/dashboard" className="flex items-center gap-3 xl:hidden cursor-pointer group text-decoration-none">
            <div className="p-1 bg-white rounded-xl shadow border border-slate-100 flex items-center justify-center shrink-0">
              <img
                src="/logo.jpg"
                alt="Vedaleo Logo"
                className="w-8 h-8 object-contain rounded-lg"
              />
            </div>
            <span className="text-xl font-extrabold text-primary brand-glow">
              Vedaleo
            </span>
          </Link>

          {/* Search Bar - hidden on small mobile */}
          <div className="hidden sm:flex items-center gap-8 w-full max-w-lg">
            <div className="relative w-full">
              <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-on-surface-variant/40">
                search
              </span>
              <input
                className="w-full bg-surface-container-low border border-surface-container-high rounded-full py-3.5 pl-14 pr-6 text-on-surface placeholder:text-on-surface-variant/40 focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all font-body-md text-sm"
                placeholder="Search skills, courses, or labs..."
                type="text"
              />
            </div>
          </div>

          {/* User Widget */}
          <div className="flex items-center gap-4 sm:gap-6 ml-auto shrink-0">
            {/* Streak Counter */}
            <div className="flex items-center gap-2.5 bg-primary/5 px-4 py-2 rounded-full border border-primary/10 shadow-inner">
              <span
                className="material-symbols-outlined text-error text-[20px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                local_fire_department
              </span>
              <span className="font-bold text-on-surface text-sm">14 Days</span>
            </div>

            {/* Notification Badge */}
            <button className="relative text-on-surface-variant hover:text-primary transition-colors p-2.5 rounded-full hover:bg-surface-container-low">
              <span className="material-symbols-outlined text-[24px]">notifications</span>
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-error rounded-full border-2 border-white"></span>
            </button>
 
            <ThemeToggle />

            {/* Profile Pic */}
            <div
              onClick={() => router.push("/student/settings")}
              className="w-11 h-11 rounded-full overflow-hidden border-2 border-primary/20 shadow-md ring-4 ring-white cursor-pointer hover:scale-105 active:scale-95 transition-all"
            >
              <img
                alt="User Profile"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCFUVGgRHW2B3rVh4yhCRg3KXJ6XPcuGG74-VylJmBE-7uJuWzoELIZOGp9rQcyicfTnonSDB3SqWhEe-RwwY3NCU2xnCIKNq_TwEfetUssaEpouKpbaH2r_NFYug6PJyY2932r9-NJD6l96lx_cY_x_FGIr6NeQQSNcn_Qg90hJ-r1dtAs9asF-NpahG4_rlkWl64Ek-y8KhmQP5d9HWLVVy3VTqg2URFBAYd3PRqDnump_hG-Cj9-F0jDPnktCuQ4gLmu0AnQqRA"
              />
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="px-6 md:px-12 py-8 max-w-[1540px] mx-auto w-full flex-grow">
          {children}
        </main>
      </div>

      {/* Mobile Navigation Dock */}
      <nav className="fixed bottom-0 left-0 right-0 h-20 bg-white/95 backdrop-blur-2xl border-t border-surface-container-high flex justify-around items-center px-6 xl:hidden z-50 shadow-lg">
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
