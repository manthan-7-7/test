"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function StudentCourses() {
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState("All Courses");

  const categories = ["All Courses", "Development", "Design", "AI & Data", "Business"];

  const courses = [
    {
      id: "neural-nets",
      category: "AI & Data",
      title: "Advanced Neural Networks & Deep Learning",
      instructor: "Dr. Aris Thorne",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAIzlcg9x6WD4NkFM_ULfpG_U10ZsoiWu8Jw1pnxXtCZV3CTeqOt3aizClIYmTha6Q1V2qms4mNp86ArAYrp-0pqUWM4U-i78nAySLG5VCO8ke3z6L1uw01k9T-voHlK2DdifRm-5eIyQQgTBD5U0wwAUGkKQGhIjmZuOfir7x3IrYkX3MvPF2EQfcr87gUMjHz8O9vVC6gDyXE4K82NcrWiBKEwCuT1bwBx0V4Lr84N7OkM41hksTjJzjPVbJYG2DvPiO8q-J6xVo",
      progress: 65,
      type: "progress",
      badgeIcon: "verified"
    },
    {
      id: "ux-strategy",
      category: "Design",
      title: "Mastering UX Strategy for SaaS Products",
      instructor: "Sarah Jenkins",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCqA7-1wOUv5cNYIR9cwnzxRc6Fqma-33JZgVHijhW2FJ4conprX_71ilGu9JTDDbRd8wk0InowfZZGeMAY4LYYrjcPwIicHmdIe5eVzDsb9uOHOy2JxQXo6Xl6Rays1O7ZWkpTmbDMZ6-dzKjHDCrhN8w4mh7_invfxNninIkVR9iA9PMzMZxUYxG6-CkDoldM740bCmm8xOAYfzpj_4wwv1B0p7lpTPCTWDX30JxujsMf0rd_bxBW80Er7sxuneEvzoyCTuXmvLw",
      duration: "12h 45m",
      lessons: "42 Lessons",
      type: "enroll",
      badgeIcon: "new_releases"
    },
    {
      id: "rust-fullstack",
      category: "Development",
      title: "Modern Fullstack Architecture with Rust",
      instructor: "Mikhail Volkov",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAYCRCpMDQxH3mvUtDho8e6ZoPJmcaaQLwqUnXffzF-KPqVaxi2jkKCJ9dGJb17yQaUFZSSAytKsVe1B2Z8slzljUqfFUJtjDokpIKa8nRwpsIkiyq9taWiz05U6pODKVyHzjzKISOzXXBwGlWWSvDREDjn0A8gbyyd30tR-qjVncDd0x2Bapx2cjxCkpn0NrCo2aQePAnSN00X8jJ2u7H4hWUNmiwvlHhojr19sOabt67jJ9C30SBXZAVtAVLsj32lYboh93BMyTQ",
      rating: "4.9 (2k+)",
      level: "Expert",
      type: "enroll",
      badgeIcon: "local_fire_department"
    },
    {
      id: "strategic-leadership",
      category: "Business",
      title: "Strategic Leadership in the Age of AI",
      instructor: "Elena Rodriguez",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAhuC5J9ZmAnh3JhtgVYMPdvPyvp7bIoi4_HV796RXpomR75Rf6Kb4kp6YEryiaiJoMQpPB8kv12d67UtHxo63p4dipWhiYZBuqYFPwldTv2XxllOQTmV5nr21xxfsLFWO--EPjIrLl1Jzsw00hFd01d-GOqz7JQp23OaQGpB2FmV5mphE0qYv51Rezj2T1sGrkUeXMOW784leLiw8Iw-rflj8ew1KtNj04XS7yVKO4rmZYiFVQzKRrZmoeunIy31xzxdcteeOt6uA",
      duration: "8h 20m",
      students: "1.5k students",
      type: "enroll",
      badgeIcon: "trending_up"
    },
    {
      id: "cybersecurity-systems",
      category: "Development",
      title: "Advanced Defensive Cybersecurity Systems",
      instructor: "James Sterling",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDtUKDVt7l_IgXZIImHvzl0pAlnKPY_H_aLpsFKSkBwhV6BsF3PzCAAB027Z9HpSt1PZgVux0Kd8M7_LDh6LVdTdK_UcwFlRS18lBCGQT4swjtKF_oMxlNmd5RoatL7v2CdsZoq4d6WuR1MFx0mZUUxmjA8guNEi-SYW0IFq0I8P7xB7e_CvQ4mfrZCaA9FTtuxnDL1FAnPaDjv_TpHhv2xeqU6_BtXJdgnbQTdNSNiWm7vg_cLZ6N-J9Gyh2j0575QTj48bOnsvw4",
      progress: 12,
      type: "progress",
      badgeIcon: "shield"
    }
  ];

  const filteredCourses = activeCategory === "All Courses"
    ? courses
    : courses.filter(c => c.category === activeCategory);

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <div className="space-y-4">
        <h2 className="text-4xl sm:text-5xl font-extrabold text-on-surface leading-tight font-headline tracking-tight">
          Master Your Future
        </h2>
        <p className="text-on-surface-variant max-w-3xl text-sm sm:text-base leading-relaxed opacity-85">
          Explore a universe of knowledge curated for the elite scholar. Gain momentum with every lesson in a clutter-free environment designed for maximum cognitive focus.
        </p>
      </div>

      {/* Category Filter Chips */}
      <div className="flex flex-wrap gap-3 sm:gap-4">
        {categories.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-8 py-3 rounded-full text-xs font-bold transition-all ${
                isActive
                  ? "bg-primary text-on-primary shadow-lg shadow-primary/20"
                  : "bg-white text-on-surface-variant border border-surface-container-high hover:border-primary hover:text-primary"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Course Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {filteredCourses.map((course) => (
          <div
            key={course.id}
            onClick={() => router.push("/student/subjects")}
            className="glass-card glass-card-hover rounded-[2rem] overflow-hidden flex flex-col transition-all duration-500 group bg-white cursor-pointer"
          >
            <div className="relative h-56 w-full overflow-hidden">
              <img
                alt={course.title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                src={course.image}
              />
              <div className="absolute top-5 left-5 bg-white/95 backdrop-blur-md px-4 py-1.5 rounded-full shadow-sm">
                <span className="text-[10px] font-extrabold text-primary uppercase">
                  {course.category}
                </span>
              </div>
            </div>
            
            <div className="p-8 flex-grow flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start gap-4 mb-3">
                  <h3 className="text-base font-extrabold text-on-surface leading-snug group-hover:text-primary transition-all">
                    {course.title}
                  </h3>
                  <span className="material-symbols-outlined text-primary mt-0.5" style={{ fontVariationSettings: "'FILL' 1" }}>
                    {course.badgeIcon}
                  </span>
                </div>
                
                <p className="text-xs text-on-surface-variant/80 font-bold mb-8 flex items-center gap-2">
                  <span className="material-symbols-outlined text-[16px] text-on-surface-variant/65">person</span>
                  <span>{course.instructor}</span>
                </p>
              </div>

              <div className="mt-auto pt-4 border-t border-slate-50">
                {course.type === "progress" ? (
                  <div className="space-y-4">
                    <div className="flex justify-between items-center text-xs font-bold">
                      <span className="text-on-surface-variant">Progress</span>
                      <span className="text-primary">{course.progress}%</span>
                    </div>
                    <div className="h-2 w-full bg-surface-container-high rounded-full overflow-hidden mb-2">
                      <div className="h-full bg-gradient-to-r from-primary to-primary-container rounded-full" style={{ width: `${course.progress}%` }}></div>
                    </div>
                    <button className="w-full bg-white hover:bg-primary text-primary hover:text-on-primary border border-primary/20 py-3.5 rounded-2xl font-bold text-xs transition-all duration-300">
                      Continue Learning
                    </button>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="flex gap-6">
                      {course.duration && (
                        <div className="flex items-center gap-1.5 text-on-surface-variant text-[11px] font-bold">
                          <span className="material-symbols-outlined text-[18px]">schedule</span>
                          <span>{course.duration}</span>
                        </div>
                      )}
                      {course.lessons && (
                        <div className="flex items-center gap-1.5 text-on-surface-variant text-[11px] font-bold">
                          <span className="material-symbols-outlined text-[18px]">menu_book</span>
                          <span>{course.lessons}</span>
                        </div>
                      )}
                      {course.rating && (
                        <div className="flex items-center gap-1.5 text-on-surface-variant text-[11px] font-bold">
                          <span className="material-symbols-outlined text-[18px] text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                          <span>{course.rating}</span>
                        </div>
                      )}
                      {course.level && (
                        <div className="flex items-center gap-1.5 text-on-surface-variant text-[11px] font-bold">
                          <span className="material-symbols-outlined text-[18px] text-secondary">bolt</span>
                          <span>{course.level}</span>
                        </div>
                      )}
                      {course.students && (
                        <div className="flex items-center gap-1.5 text-on-surface-variant text-[11px] font-bold">
                          <span className="material-symbols-outlined text-[18px]">group</span>
                          <span>{course.students}</span>
                        </div>
                      )}
                    </div>
                    <button className="w-full bg-primary hover:bg-primary/95 text-on-primary py-3.5 rounded-2xl font-bold text-xs shadow-md shadow-primary/10 transition-all duration-300">
                      Enroll Now
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}

        {/* Promotion Achievement Card */}
        <div className="bg-primary rounded-[2rem] overflow-hidden flex flex-col p-10 justify-center items-center text-center relative group shadow-lg min-h-[380px]">
          <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
          <div className="relative z-10 space-y-6">
            <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mx-auto border border-white/20 backdrop-blur-sm shadow-md">
              <span className="material-symbols-outlined text-white text-[38px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                auto_awesome
              </span>
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl text-white font-extrabold font-headline leading-tight">
                Unlock Your Potential
              </h3>
              <p className="text-xs text-white/80 max-w-[220px] mx-auto leading-relaxed font-semibold">
                Complete 5 more modules to earn the &apos;Archmage&apos; badge.
              </p>
            </div>
            <button
              onClick={() => router.push("/student/gamification")}
              className="bg-white text-primary px-8 py-3.5 rounded-full font-bold text-xs hover:scale-105 active:scale-95 shadow-lg shadow-black/10 transition-all duration-300"
            >
              View Achievements
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
