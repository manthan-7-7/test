"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { getCourses, Course } from "@/lib/coursesService";

export default function StudentCourses() {
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState("All Courses");
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  const categories = ["All Courses", "Development", "Design", "AI & Data", "Business"];

  useEffect(() => {
    const loadCourses = async () => {
      setLoading(true);
      try {
        const data = await getCourses();
        setCourses(data);
      } catch (err) {
        console.error("Failed to load courses", err);
      } finally {
        setLoading(false);
      }
    };

    loadCourses();
  }, []);

  const filteredCourses = activeCategory === "All Courses"
    ? courses
    : courses.filter(c => c.category === activeCategory);

  const handleEnroll = (courseId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    
    const updatedCourses = courses.map((c) => {
      if (c.id === courseId) {
        return {
          ...c,
          type: "progress" as const,
          progress: 0
        };
      }
      return c;
    });
    
    setCourses(updatedCourses);
    localStorage.setItem("vedaleo_courses_v2", JSON.stringify(updatedCourses));
    setSelectedCourse(null);
  };

  const handleContinue = (courseId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    router.push(`/student/classroom?classId=${courseId}`);
  };

  // Get current syllabus and overview for selected modal course
  const selectedCourseDetails = selectedCourse
    ? {
        overview: selectedCourse.overviewText || selectedCourse.description,
        syllabus: selectedCourse.syllabusModules || [
          {
            title: "Module 1: Fundamentals",
            duration: "Week 1",
            topics: ["Introduction to " + selectedCourse.title, "Core concepts and principles", "Best practices"],
            project: "Course Kickoff Challenge"
          },
          {
            title: "Module 2: Advanced Topics",
            duration: "Week 2",
            topics: ["Advanced execution", "Scaling and optimization", "Real-world cases"]
          }
        ]
      }
    : null;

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
                  : "bg-white text-on-surface-variant border border-surface-container-high hover:border-primary hover:text-primary cursor-pointer"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Course Grid */}
      {loading ? (
        <div className="flex flex-col items-center justify-center p-20 space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
          <p className="text-sm font-bold text-on-surface-variant/80">Assembling scholar courses...</p>
        </div>
      ) : filteredCourses.length === 0 ? (
        <div className="p-16 flex flex-col items-center justify-center text-center space-y-4 glass-card rounded-[2rem]">
          <div className="w-16 h-16 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400">
            <span className="material-symbols-outlined text-[32px]">menu_book</span>
          </div>
          <div className="space-y-1">
            <h4 className="text-lg font-extrabold text-slate-800">No courses in category</h4>
            <p className="text-xs text-slate-400 max-w-sm">
              There are currently no registered courses matching "{activeCategory}".
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              onClick={() => setSelectedCourse(course)}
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
                  
                  <p className="text-xs text-on-surface-variant/80 font-bold mb-4 flex items-center gap-2">
                    <span className="material-symbols-outlined text-[16px] text-on-surface-variant/65">person</span>
                    <span>{course.instructor}</span>
                  </p>

                  <p className="text-[11px] text-on-surface-variant/70 leading-relaxed font-semibold mb-6 line-clamp-2">
                    {course.description}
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
                      <button 
                        onClick={(e) => handleContinue(course.id, e)}
                        className="w-full bg-white hover:bg-primary text-primary hover:text-on-primary border border-primary/20 py-3.5 rounded-2xl font-bold text-xs transition-all duration-300 cursor-pointer"
                      >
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
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedCourse(course);
                        }}
                        className="w-full bg-primary hover:bg-primary/95 text-on-primary py-3.5 rounded-2xl font-bold text-xs shadow-md shadow-primary/10 transition-all duration-300 cursor-pointer"
                      >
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
                onClick={(e) => {
                  e.stopPropagation();
                  router.push("/student/dashboard#gamification");
                }}
                className="bg-white text-primary px-8 py-3.5 rounded-full font-bold text-xs hover:scale-105 active:scale-95 shadow-lg shadow-black/10 transition-all duration-300 cursor-pointer"
              >
                View Achievements
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Course Details Modal */}
      {selectedCourse && selectedCourseDetails && (
        <div 
          onClick={() => setSelectedCourse(null)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="bg-white w-full max-w-3xl rounded-[2.5rem] shadow-2xl overflow-hidden relative border border-slate-100 flex flex-col max-h-[90vh] my-8 animate-in fade-in duration-300"
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedCourse(null)}
              className="absolute top-6 right-6 text-slate-400 hover:text-primary transition-colors cursor-pointer w-10 h-10 rounded-full hover:bg-slate-50 flex items-center justify-center z-10"
            >
              <span className="material-symbols-outlined text-[24px]">close</span>
            </button>

            {/* Header Content */}
            <div className="p-8 pb-4 pr-16">
              <div className="flex items-center gap-3 mb-2">
                <span 
                  className="material-symbols-outlined text-primary text-[32px]" 
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  {selectedCourse.badgeIcon}
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800 font-headline leading-tight">
                  {selectedCourse.title}
                </h2>
              </div>
              
              {/* Badges/Meta Row */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-4">
                {selectedCourse.duration && (
                  <div className="flex items-center gap-1.5 text-slate-500 text-xs font-bold">
                    <span className="material-symbols-outlined text-[18px]">schedule</span>
                    <span>{selectedCourse.duration}</span>
                  </div>
                )}
                
                {selectedCourse.level && (
                  <div className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold border ${
                    selectedCourse.level === "Beginner" 
                      ? "bg-emerald-50 text-emerald-700 border-emerald-100" 
                      : selectedCourse.level === "Intermediate" 
                        ? "bg-amber-50 text-amber-700 border-amber-100" 
                        : "bg-rose-50 text-rose-700 border-rose-100"
                  }`}>
                    <span className="material-symbols-outlined text-[16px] text-current">bolt</span>
                    <span>{selectedCourse.level}</span>
                  </div>
                )}

                {selectedCourse.lessons && (
                  <div className="flex items-center gap-1.5 text-slate-500 text-xs font-bold">
                    <span className="material-symbols-outlined text-[18px]">groups</span>
                    <span>{selectedCourse.lessons}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Modal Body (Scrollable) */}
            <div className="p-8 pt-4 overflow-y-auto space-y-6 flex-grow">
              {/* Subject Overview */}
              <div>
                <h3 className="border-l-4 border-primary pl-3 text-xs font-extrabold text-slate-800 tracking-wider uppercase mb-3">
                  Subject Overview
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm font-semibold leading-relaxed">
                  {selectedCourseDetails.overview}
                </p>
              </div>

              {/* Syllabus Section */}
              <div>
                <h3 className="border-l-4 border-primary pl-3 text-xs font-extrabold text-slate-800 tracking-wider uppercase mb-4">
                  Sample Customizable Syllabus
                </h3>
                
                <div className="space-y-4">
                  {selectedCourseDetails.syllabus.map((module, mIdx) => (
                    <div 
                      key={mIdx}
                      className="bg-slate-50/50 border border-slate-100/80 rounded-2xl p-5 relative"
                    >
                      <div className="flex justify-between items-center mb-3">
                        <h4 className="text-sm font-extrabold text-slate-800 font-headline">
                          {module.title}
                        </h4>
                        <span className="px-2.5 py-1 bg-slate-100 text-slate-500 rounded-md text-[10px] font-extrabold uppercase tracking-wide">
                          {module.duration}
                        </span>
                      </div>
                      
                      <ul className="space-y-2 mt-3 pl-1">
                        {module.topics.map((topic, tIdx) => (
                          <li key={tIdx} className="flex items-start gap-2.5 text-slate-600 text-xs font-semibold leading-relaxed">
                            <span className="text-primary mt-1.5 text-[8px] shrink-0">•</span>
                            <span>{topic}</span>
                          </li>
                        ))}
                      </ul>

                      {module.project && (
                        <div className="mt-4 bg-[#f0f7ff] border border-blue-100/70 rounded-xl p-3.5 flex items-center gap-3">
                          <span 
                            className="material-symbols-outlined text-primary text-[20px] shrink-0" 
                            style={{ fontVariationSettings: "'FILL' 1" }}
                          >
                            task_alt
                          </span>
                          <div className="flex-1 min-w-0">
                            <p className="text-[10px] font-extrabold text-primary uppercase tracking-wide">Practical Project</p>
                            <p className="text-xs font-bold text-slate-700 mt-0.5 truncate">{module.project}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sticky Modal Footer */}
            <div className="p-6 px-8 border-t border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row justify-between items-center gap-4 shrink-0">
              <div className="text-center sm:text-left">
                <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-widest">
                  Flexible Timings
                </span>
                <p className="text-sm font-extrabold text-slate-800 mt-0.5">
                  1:1 Live Sessions
                </p>
              </div>
              
              {selectedCourse.type === "progress" ? (
                <button
                  onClick={(e) => handleContinue(selectedCourse.id, e)}
                  className="w-full sm:w-auto bg-primary hover:bg-primary/95 text-on-primary px-8 py-3.5 rounded-2xl font-bold text-xs shadow-md shadow-primary/10 transition-all duration-300 cursor-pointer"
                >
                  Continue Learning
                </button>
              ) : (
                <button
                  onClick={(e) => handleEnroll(selectedCourse.id, e)}
                  className="w-full sm:w-auto bg-primary hover:bg-primary/95 text-on-primary px-8 py-3.5 rounded-2xl font-bold text-xs shadow-md shadow-primary/10 transition-all duration-300 cursor-pointer"
                >
                  Enroll Now
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

