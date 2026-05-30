"use client";

import React, { useState } from "react";

export default function TeacherScheduleClass() {
  const [success, setSuccess] = useState("");
  const [subject, setSubject] = useState("Advanced Web3 Architectures & Smart Contracts");
  const [date, setDate] = useState(() => new Date().toISOString().split("T")[0]);
  const [startTime, setStartTime] = useState("14:30");
  const [endTime, setEndTime] = useState("16:00");
  const [cohort, setCohort] = useState("Grade 11 - STEM A");
  const [maxAttendance, setMaxAttendance] = useState("60");

  const formatTimeTo12Hour = (timeStr: string) => {
    if (!timeStr) return "";
    const [hoursStr, minutesStr] = timeStr.split(":");
    let hours = parseInt(hoursStr, 10);
    const ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12;
    hours = hours ? hours : 12; // the hour '0' should be '12'
    const formattedHours = hours < 10 ? `0${hours}` : hours;
    return `${formattedHours}:${minutesStr} ${ampm}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newClass = {
      id: Date.now().toString(),
      title: subject,
      instructor: "Dr. Elena Vance",
      instructorTitle: "Senior Instructor",
      instructorAvatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDeDVDIm94g-wOUcyZ7qzAKI3O5cRrFQrsViZfC37Wx2Mz7XM6eI94ipWyzcLu5RHDFmj0rQU2jIHgkVGoMzwdlANIDaSuWYw80hM_Cmz7FGFddiLpBScoAS94xvPMYOL0O7NhUKUdp3-fCW7S9np4NxNM5i1MDZqUMZkIcTn2wvwVFl_Awck-32OOsZtsUmeg-ZBeMaKsJ5lpO6VjBmR2ATUGhAb-JnkTPypKLl8iGSN7Kw95pIJnm1wSnUKz9YjXtpkjJ_pkOKQ",
      date: date,
      startTime: formatTimeTo12Hour(startTime),
      endTime: formatTimeTo12Hour(endTime),
      cohort: cohort,
      maxAttendance: parseInt(maxAttendance) || 60,
      attendingCount: Math.floor(Math.random() * 20) + 15,
      isUserScheduled: true
    };

    const defaultClasses = [
      {
        id: "default-1",
        title: "Quantum Physics: Beyond the Standard Model",
        instructor: "Dr. Julian Thorne",
        instructorTitle: "Research Fellow",
        instructorAvatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuC5VOlMrltE34dkKpEHO8LXYsTn2xAmb2ZaRx7jD-1GRyrQNwdy-GkwMvXacuk8Vz0rnu3hmi3KAz_zsc6t-7zG-R2nAWsK0qACLCxe5P9rNKM65Aoew3o8Ap3L3A5BKnbxBgJKU0cCaLh_k9tWo8EMlVqEs4qvu3EVdY0xmjmuiOluFYv75U4ORHaHuWQWGeJuw3MVtIJMvTX8EVeU3JCDN2-agb8YhXL7hCytpM2Kh7nnyZR4JYwfCaD_P3tmrS08yqmm1JmTfsA",
        date: new Date().toISOString().split("T")[0],
        startTime: "10:00 AM",
        endTime: "11:30 AM",
        cohort: "Grade 12 - Quantum Advanced",
        maxAttendance: 100,
        attendingCount: 1240,
        status: "Live Now"
      },
      {
        id: "default-2",
        title: "Neural Networks: Custom Architectures",
        instructor: "Elena Rodriguez",
        instructorTitle: "AI Engineering Lead",
        instructorAvatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDFDpxg26_J6xH4yEXnQ7N5KCunW6-3Gl06w7i7-fTaCOil87lGXANeHHbVZ8zCJCuC3o5K75_ePjskV2BuUe6tpd53JIBcbb7NfkXJb1on3xUnP_qODKCaRziwT3Ev3F-81AN8yhco41VMXUDQsBSR0AbkDayfxguhzf74rGT00U6M43FtOw5sf2bExBLUZyow8Uom-vmHbac3N0sPtY0F_u_nirR9HyrQKzZyUmvJnGgvfhHiYRpLob3RtJQjBu-AL760K-zA5_I",
        date: new Date().toISOString().split("T")[0],
        startTime: "02:30 PM",
        endTime: "04:00 PM",
        cohort: "Grade 11 - STEM B",
        maxAttendance: 60,
        attendingCount: 42,
        status: "Upcoming"
      },
      {
        id: "default-3",
        title: "Behavioral Economics in Product Design",
        instructor: "Markus Vogel",
        instructorTitle: "Product Strategy Dir.",
        instructorAvatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBtonxokiUoaBiYqMfRZlVNqerYE0DCqt3h8YffP4UDB_V-6QAZPD61ghQ8GY9FLmLCnMXjQtEsqkI81MfK1zUmzuicaqgvIhT7pxOH8x8njBkswFju6maSxMxcaaWkUBbTboHtTin73reVvD70yrXZ8OvUsmV8K3Repo6icAPCdeqCuE7oZ4SZEebhwD5kWmy_UzPAu5t88flcIiThK3MUNVpLl6she8USFGyzl_EG8A6vuxHnYJEibuT9oBk3r4H8eClPFr4INYI",
        date: new Date().toISOString().split("T")[0],
        startTime: "05:45 PM",
        endTime: "07:15 PM",
        cohort: "Grade 11 - STEM A",
        maxAttendance: 80,
        attendingCount: 0,
        status: "Upcoming"
      }
    ];

    const stored = localStorage.getItem("scheduledClasses");
    const existingClasses = stored ? JSON.parse(stored) : defaultClasses;
    
    const updatedClasses = [newClass, ...existingClasses];
    localStorage.setItem("scheduledClasses", JSON.stringify(updatedClasses));

    setSuccess("Live lecture session scheduled and cohort calendar updated successfully!");
    
    // Reset Form Fields
    setSubject("");
    setDate(new Date().toISOString().split("T")[0]);
    setStartTime("");
    setEndTime("");
    setCohort("Grade 11 - STEM A");
    setMaxAttendance("60");

    setTimeout(() => setSuccess(""), 4000);
  };

  return (
    <div className="space-y-12">
      <section className="mb-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-outline-variant/20 pb-6">
          <div>
            <h2 className="text-3xl font-extrabold text-on-surface font-headline tracking-tight">
              Live Class Scheduler
            </h2>
            <p className="text-on-surface-variant text-sm mt-1.5 opacity-80">
              Schedule new lectures, workshops, or exam preparation slots to student calendars.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-3xl">
        <div className="light-card rounded-[2.5rem] bg-white border border-outline-variant/20 shadow-xl p-8 sm:p-10">
          <h3 className="font-headline text-lg font-extrabold text-on-surface mb-8">Lecture Parameters</h3>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-on-surface-variant">Class Subject / Topic</label>
                <input
                  type="text"
                  placeholder="e.g., Lattice Diffraction Lab Analysis"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full border border-slate-200 hover:border-slate-300 rounded-2xl p-4 text-xs font-semibold bg-white"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-on-surface-variant">Instructor Role</label>
                <input
                  type="text"
                  defaultValue="Dr. Elena Vance"
                  className="w-full border border-slate-200 hover:border-slate-300 rounded-2xl p-4 text-xs font-semibold bg-slate-50 text-slate-400 cursor-not-allowed"
                  disabled
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-on-surface-variant">Date of Session</label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full border border-slate-200 hover:border-slate-300 rounded-2xl p-4 text-xs font-semibold bg-white text-slate-500"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-on-surface-variant">Start Time</label>
                  <input
                    type="time"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className="w-full border border-slate-200 hover:border-slate-300 rounded-2xl p-4 text-xs font-semibold bg-white text-slate-500"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-on-surface-variant">End Time</label>
                  <input
                    type="time"
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                    className="w-full border border-slate-200 hover:border-slate-300 rounded-2xl p-4 text-xs font-semibold bg-white text-slate-500"
                    required
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-on-surface-variant">Cohort Target</label>
                <select
                  value={cohort}
                  onChange={(e) => setCohort(e.target.value)}
                  className="w-full border border-slate-200 hover:border-slate-300 rounded-2xl p-4 text-xs font-semibold bg-white outline-none cursor-pointer"
                >
                  <option>Grade 11 - STEM A</option>
                  <option>Grade 11 - STEM B</option>
                  <option>Grade 12 - Quantum Advanced</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-on-surface-variant">Max Attendance Limit</label>
                <input
                  type="number"
                  value={maxAttendance}
                  onChange={(e) => setMaxAttendance(e.target.value)}
                  className="w-full border border-slate-200 hover:border-slate-300 rounded-2xl p-4 text-xs font-semibold bg-white"
                  required
                />
              </div>
            </div>

            {success && (
              <p className="text-green-600 text-xs font-bold px-1">{success}</p>
            )}

            <div className="pt-4 border-t border-slate-50 flex gap-4">
              <button className="bg-primary hover:bg-primary/95 text-on-primary px-8 py-4 rounded-2xl font-bold text-xs shadow-lg shadow-primary/20 squishy-button transition-all">
                Publish Class to Calendar
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
