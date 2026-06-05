"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function AdminQuizHistoryPage() {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);

  // Data states
  const [attempts, setAttempts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Search & Filter states
  const [searchTerm, setSearchTerm] = useState("");
  const [dateFilter, setDateFilter] = useState("");
  
  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Authorization check (matching layout convention)
  useEffect(() => {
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

  // Load and join attempt records
  const loadAttemptsData = async () => {
    if (!authorized) return;
    setLoading(true);
    setError(null);
    try {
      // 1. Fetch attempts
      const { data: attemptsList, error: aError } = await supabase
        .from("student_quiz_attempts")
        .select("*")
        .order("submitted_at", { ascending: false });

      if (aError) {
        throw new Error(aError.message);
      }

      if (!attemptsList || attemptsList.length === 0) {
        setAttempts([]);
        setLoading(false);
        return;
      }

      // 2. Extract IDs for batch querying
      const studentIds = Array.from(new Set(attemptsList.map((a) => a.student_id).filter(Boolean)));
      const quizIds = Array.from(new Set(attemptsList.map((a) => a.quiz_id).filter(Boolean)));

      // 3. Query profiles and quizzes in parallel
      const [profilesRes, quizzesRes] = await Promise.all([
        supabase.from("profiles").select("id, full_name, email").in("id", studentIds),
        supabase.from("daily_quizzes").select("id, title, quiz_date").in("id", quizIds)
      ]);

      const profilesMap = new Map(profilesRes.data?.map((p) => [p.id, p]) || []);
      const quizzesMap = new Map(quizzesRes.data?.map((q) => [q.id, q]) || []);

      // 4. Resolve the questions count per quiz dynamically to display correct percentage
      const { data: questionsList } = await supabase
        .from("student_quiz_questions")
        .select("id, quiz_id");
      
      const quizQuestionCountMap = new Map<string, number>();
      questionsList?.forEach((q) => {
        if (q.quiz_id) {
          quizQuestionCountMap.set(q.quiz_id, (quizQuestionCountMap.get(q.quiz_id) || 0) + 1);
        }
      });

      // 5. Build joined attempts representation
      const joined = attemptsList.map((attempt) => {
        const studentProfile = profilesMap.get(attempt.student_id) || { full_name: "Unknown Student", email: "N/A" };
        const quizDetails = quizzesMap.get(attempt.quiz_id) || { title: "Unknown Quiz", quiz_date: "" };
        const totalQuestions = quizQuestionCountMap.get(attempt.quiz_id) || 0;

        return {
          id: attempt.id,
          score: attempt.score,
          submittedAt: attempt.submitted_at,
          studentName: studentProfile.full_name,
          studentEmail: studentProfile.email,
          quizTitle: quizDetails.title,
          quizDate: quizDetails.quiz_date,
          totalQuestions
        };
      });

      setAttempts(joined);
    } catch (err: any) {
      console.error("Error loading attempts details:", err);
      setError("Failed to load quiz attempts database log.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAttemptsData();
  }, [authorized]);

  // Handle filtering
  const filteredAttempts = attempts.filter((attempt) => {
    const matchesName = attempt.studentName.toLowerCase().includes(searchTerm.toLowerCase());
    
    // Date filter matches quiz date (YYYY-MM-DD)
    const matchesDate = dateFilter ? attempt.quizDate === dateFilter : true;
    
    return matchesName && matchesDate;
  });

  // Reset pagination on filter change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, dateFilter]);

  // Compute pagination bounds
  const totalItems = filteredAttempts.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedAttempts = filteredAttempts.slice(startIndex, startIndex + itemsPerPage);

  // Compute overall analytics KPIs
  const totalAttemptsCount = attempts.length;
  const perfectAttemptsCount = attempts.filter((a) => a.score === a.totalQuestions && a.totalQuestions > 0).length;
  const averageAccuracy = attempts.length > 0
    ? Math.round(
        (attempts.reduce((sum, a) => sum + (a.totalQuestions > 0 ? a.score / a.totalQuestions : 0), 0) / attempts.length) * 100
      )
    : 0;

  if (!authorized) {
    return null; // Layout will handle redirect
  }

  return (
    <div className="space-y-10">
      {/* Top Header */}
      <section className="border-b border-outline-variant/20 pb-6 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <h2 className="text-3xl font-extrabold text-on-surface font-headline tracking-tight">
            Quiz History & Audits
          </h2>
          <p className="text-on-surface-variant text-sm mt-1.5 opacity-80">
            Review live dashboard logs, quiz success metrics, and student scores.
          </p>
        </div>
        <button
          onClick={loadAttemptsData}
          className="px-5 py-2.5 bg-white hover:bg-slate-50 border border-slate-200 hover:border-primary text-on-surface hover:text-primary rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer shadow-sm"
        >
          <span className="material-symbols-outlined text-[16px]">refresh</span>
          <span>Refresh Logs</span>
        </button>
      </section>

      {/* KPI Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Total Attempts Card */}
        <div className="light-card rounded-[2rem] p-6 bg-white border border-outline-variant/20 shadow-md flex items-center gap-5">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
            <span className="material-symbols-outlined text-[24px]">assignment_turned_in</span>
          </div>
          <div>
            <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Total Quiz Submissions</p>
            <h4 className="text-2xl font-extrabold text-on-surface mt-1">{totalAttemptsCount}</h4>
          </div>
        </div>

        {/* Average Accuracy Card */}
        <div className="light-card rounded-[2rem] p-6 bg-white border border-outline-variant/20 shadow-md flex items-center gap-5">
          <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[24px]">analytics</span>
          </div>
          <div>
            <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Average Class Accuracy</p>
            <h4 className="text-2xl font-extrabold text-on-surface mt-1">
              {attempts.length > 0 ? `${averageAccuracy}%` : "N/A"}
            </h4>
          </div>
        </div>

        {/* Perfect Scores Card */}
        <div className="light-card rounded-[2rem] p-6 bg-white border border-outline-variant/20 shadow-md flex items-center gap-5">
          <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-500 flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[24px]" style={{ fontVariationSettings: "'FILL' 1" }}>emoji_events</span>
          </div>
          <div>
            <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Perfect Scores (100%)</p>
            <h4 className="text-2xl font-extrabold text-on-surface mt-1">{perfectAttemptsCount}</h4>
          </div>
        </div>
      </div>

      {/* Main Table Card */}
      <div className="light-card rounded-[2.5rem] bg-white border border-outline-variant/20 shadow-xl overflow-hidden">
        
        {/* Table Filters Header */}
        <div className="p-8 border-b border-slate-50 flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center bg-slate-50/50">
          <div className="flex-1 max-w-md">
            <div className="relative">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant/40 text-[18px]">
                search
              </span>
              <input
                className="w-full bg-white border border-slate-200 focus:border-primary rounded-xl py-3 pl-11 pr-4 text-xs font-semibold placeholder:text-slate-400"
                placeholder="Search by student name..."
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            {/* Date Picker */}
            <div className="relative">
              <input
                className="bg-white border border-slate-200 focus:border-primary rounded-xl py-3 px-4 text-xs font-semibold text-slate-600 outline-none w-full sm:w-48 cursor-pointer"
                type="date"
                title="Filter by quiz date"
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
              />
              {dateFilter && (
                <button
                  onClick={() => setDateFilter("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 font-bold text-xs"
                >
                  <span className="material-symbols-outlined text-[16px]">close</span>
                </button>
              )}
            </div>

            {/* Clear Filters Helper */}
            {(searchTerm || dateFilter) && (
              <button
                onClick={() => {
                  setSearchTerm("");
                  setDateFilter("");
                }}
                className="px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-800 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                Clear Filters
              </button>
            )}
          </div>
        </div>

        {/* Content States */}
        {loading ? (
          <div className="p-20 flex flex-col items-center justify-center space-y-4">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
            <p className="text-xs font-bold text-slate-400">Auditing scholar attempts...</p>
          </div>
        ) : error ? (
          <div className="p-20 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-error/10 flex items-center justify-center mx-auto text-error">
              <span className="material-symbols-outlined text-[32px]">warning</span>
            </div>
            <p className="text-sm font-bold text-error">{error}</p>
          </div>
        ) : paginatedAttempts.length === 0 ? (
          <div className="p-20 flex flex-col items-center justify-center text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400">
              <span className="material-symbols-outlined text-[32px]">history</span>
            </div>
            <div className="space-y-1">
              <h4 className="text-base font-extrabold text-slate-800">No attempts found</h4>
              <p className="text-xs text-slate-400 max-w-sm">
                No attempt logs match the specified search query or date filter.
              </p>
            </div>
          </div>
        ) : (
          <>
            {/* Table layout */}
            <div className="overflow-x-auto overflow-y-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100 text-xs font-bold text-slate-500 uppercase">
                    <th className="p-6">Student Name</th>
                    <th className="p-6">Student Email</th>
                    <th className="p-6">Quiz Date</th>
                    <th className="p-6">Quiz Title</th>
                    <th className="p-6">Score</th>
                    <th className="p-6">Accuracy</th>
                    <th className="p-6 text-right">Submitted At</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedAttempts.map((item) => {
                    const accuracyPercent = item.totalQuestions > 0 ? Math.round((item.score / item.totalQuestions) * 100) : 0;
                    const isPerfect = item.score === item.totalQuestions && item.totalQuestions > 0;

                    return (
                      <tr
                        key={item.id}
                        className="border-b border-slate-100 text-xs font-semibold text-slate-700 hover:bg-slate-50/40 transition-colors"
                      >
                        {/* Student Name */}
                        <td className="p-6 font-bold text-on-surface">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs uppercase shrink-0 shadow-sm border border-primary/5">
                              {item.studentName ? item.studentName.substring(0, 2) : "ST"}
                            </div>
                            <span className="truncate max-w-[140px] font-bold text-on-surface font-headline">
                              {item.studentName}
                            </span>
                          </div>
                        </td>

                        {/* Student Email */}
                        <td className="p-6 text-slate-600 font-medium">
                          {item.studentEmail}
                        </td>

                        {/* Quiz Date */}
                        <td className="p-6 text-slate-600 font-medium">
                          {item.quizDate ? (
                            <span className="px-2.5 py-1 bg-slate-100 rounded-lg text-slate-600 font-bold border border-slate-200">
                              {new Date(item.quizDate + "T00:00:00").toLocaleDateString("en-US", {
                                month: "short",
                                day: "numeric",
                                year: "numeric",
                              })}
                            </span>
                          ) : (
                            "N/A"
                          )}
                        </td>

                        {/* Quiz Title */}
                        <td className="p-6 text-slate-800 font-bold truncate max-w-[160px]" title={item.quizTitle}>
                          {item.quizTitle}
                        </td>

                        {/* Score */}
                        <td className="p-6 font-extrabold text-on-surface">
                          {item.score} / {item.totalQuestions || "N/A"}
                        </td>

                        {/* Accuracy badge */}
                        <td className="p-6">
                          <span
                            className={`px-3 py-1.5 rounded-full text-[10px] font-extrabold uppercase border
                              ${
                                isPerfect
                                  ? "bg-amber-50 text-amber-600 border-amber-200 shadow-sm"
                                  : accuracyPercent >= 70
                                  ? "bg-emerald-50 text-emerald-600 border-emerald-200"
                                  : accuracyPercent >= 40
                                  ? "bg-amber-50 text-amber-600 border-amber-100"
                                  : "bg-error/5 text-error border-error/15"
                              }
                            `}
                          >
                            {accuracyPercent}%
                          </span>
                        </td>

                        {/* Submitted At */}
                        <td className="p-6 text-right text-slate-400 font-medium">
                          {item.submittedAt ? (
                            <span title={new Date(item.submittedAt).toLocaleString()}>
                              {new Date(item.submittedAt).toLocaleDateString("en-US", {
                                month: "short",
                                day: "numeric",
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </span>
                          ) : (
                            "N/A"
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Table Pagination Footer */}
            <div className="p-6 border-t border-slate-50 flex items-center justify-between bg-slate-50/30">
              <span className="text-[11px] font-bold text-slate-500">
                Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, totalItems)} of {totalItems} Entries
              </span>

              <div className="flex items-center gap-2">
                {/* Previous Page */}
                <button
                  onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                  disabled={currentPage === 1}
                  className={`px-3 py-2 rounded-lg border transition-all text-xs font-bold flex items-center gap-1
                    ${
                      currentPage === 1
                        ? "bg-slate-50 text-slate-300 border-slate-100 cursor-not-allowed"
                        : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:text-primary cursor-pointer shadow-sm"
                    }
                  `}
                >
                  <span className="material-symbols-outlined text-[14px]">chevron_left</span>
                  <span>Prev</span>
                </button>

                {/* Page Indicator */}
                <span className="text-xs font-bold text-slate-600 px-3">
                  Page {currentPage} of {totalPages}
                </span>

                {/* Next Page */}
                <button
                  onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className={`px-3 py-2 rounded-lg border transition-all text-xs font-bold flex items-center gap-1
                    ${
                      currentPage === totalPages
                        ? "bg-slate-50 text-slate-300 border-slate-100 cursor-not-allowed"
                        : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:text-primary cursor-pointer shadow-sm"
                    }
                  `}
                >
                  <span>Next</span>
                  <span className="material-symbols-outlined text-[14px]">chevron_right</span>
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
