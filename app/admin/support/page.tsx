"use client";

import React, { useState, useEffect } from "react";
import { getTickets, resolveTicket, resetTicketsToDefault, Ticket } from "@/lib/ticketsService";

export default function AdminSupport() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState<"All" | "Pending" | "Resolved">("All");
  const [success, setSuccess] = useState("");

  const loadTicketsData = async () => {
    setLoading(true);
    try {
      const data = await getTickets();
      setTickets(data);
    } catch (err) {
      console.error("Failed to load tickets", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTicketsData();
  }, []);

  const handleResolve = async (id: string, sender: string) => {
    try {
      await resolveTicket(id);
      setSuccess(`Support ticket from ${sender} was marked as Resolved.`);
      loadTicketsData();
      setTimeout(() => setSuccess(""), 4000);
    } catch (err) {
      console.error(err);
    }
  };

  const handleResetDefaults = () => {
    if (confirm("Reset support tickets to default mocks?")) {
      resetTicketsToDefault();
      setSuccess("Support tickets successfully reset to defaults.");
      loadTicketsData();
      setTimeout(() => setSuccess(""), 4000);
    }
  };

  const filteredTickets = tickets.filter((ticket) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Pending") return ticket.status === "Pending Audit";
    if (activeFilter === "Resolved") return ticket.status === "Resolved";
    return true;
  });

  return (
    <div className="space-y-12 animate-fade-in">
      {/* Header */}
      <section className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-outline-variant/20 pb-6">
          <div>
            <h2 className="text-3xl font-extrabold text-on-surface font-headline tracking-tight">
              Support &amp; Help Tickets
            </h2>
            <p className="text-on-surface-variant text-sm mt-1.5 opacity-80">
              Audit platform tickets submitted by instructors or scholars.
            </p>
          </div>
          <button 
            onClick={handleResetDefaults}
            className="px-6 py-2.5 bg-white border border-outline-variant/20 rounded-xl text-primary hover:bg-primary/5 font-bold text-xs flex items-center gap-2 hover:shadow-md transition-all self-start sm:self-auto cursor-pointer"
          >
            <span className="material-symbols-outlined text-[16px]">restart_alt</span>
            <span>Reset Default Tickets</span>
          </button>
        </div>
      </section>

      {success && (
        <div className="bg-emerald-50 text-emerald-700 border border-emerald-150 p-4 rounded-2xl text-xs font-bold flex items-center gap-2 animate-fade-in">
          <span className="material-symbols-outlined text-[18px]">check_circle</span>
          <span>{success}</span>
        </div>
      )}

      {/* Main Container Card */}
      <div className="light-card rounded-[2.5rem] bg-white border border-outline-variant/20 shadow-xl overflow-hidden">
        {/* Card Header & Filters */}
        <div className="p-8 border-b border-slate-50 flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white">
          <h3 className="font-headline text-base font-extrabold text-on-surface">Active Platform Tickets</h3>
          
          {/* Tabs Filter */}
          <div className="flex bg-slate-100 rounded-xl p-1 gap-1 border border-slate-200/20 max-w-[340px]">
            {(["All", "Pending", "Resolved"] as const).map((tab) => {
              const isActive = activeFilter === tab;
              const tabCount = tickets.filter(t => {
                if (tab === "All") return true;
                if (tab === "Pending") return t.status === "Pending Audit";
                return t.status === "Resolved";
              }).length;

              return (
                <button
                  key={tab}
                  onClick={() => setActiveFilter(tab)}
                  className={`px-4 py-2 text-[10px] font-bold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${
                    isActive
                      ? "bg-white text-primary shadow-sm font-extrabold"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  <span>{tab}</span>
                  <span className={`px-1.5 py-0.5 rounded-full text-[8px] font-extrabold ${isActive ? "bg-primary/10 text-primary" : "bg-slate-200 text-slate-500"}`}>
                    {tabCount}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
        
        {loading ? (
          <div className="p-16 flex flex-col items-center justify-center space-y-4">
            <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-primary"></div>
            <p className="text-xs font-bold text-slate-400">Fetching ticket database...</p>
          </div>
        ) : filteredTickets.length === 0 ? (
          <div className="p-16 flex flex-col items-center justify-center text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400">
              <span className="material-symbols-outlined text-[32px]">question_answer</span>
            </div>
            <div className="space-y-1">
              <h4 className="text-sm font-extrabold text-slate-800">No support tickets found</h4>
              <p className="text-xs text-slate-400 max-w-sm">
                There are currently no tickets matching the filter &quot;{activeFilter}&quot;.
              </p>
            </div>
          </div>
        ) : (
          <div className="p-8 divide-y divide-slate-100 space-y-4 max-h-[700px] overflow-y-auto scrollbar-none">
            {filteredTickets.map((item) => (
              <div key={item.id} className="p-6 rounded-2xl border border-slate-100/70 flex flex-wrap items-center justify-between gap-6 hover:shadow-md transition-all bg-white group">
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 border shadow-sm ${
                    item.role === "teacher" 
                      ? "bg-secondary/5 text-secondary border-secondary/10" 
                      : "bg-primary/5 text-primary border-primary/10"
                  }`}>
                    <span className="material-symbols-outlined text-[22px]">
                      {item.role === "teacher" ? "school" : "person"}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="font-extrabold text-sm text-on-surface group-hover:text-primary transition-colors">{item.sender}</h4>
                      <span className="text-[7px] text-slate-300">•</span>
                      <span className="text-[10px] text-slate-400 font-bold">{item.senderEmail}</span>
                      <span className="text-[7px] text-slate-300">•</span>
                      <span className="text-[10px] text-secondary font-extrabold capitalize">{item.role}</span>
                    </div>
                    <p className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wide">Category: {item.category}</p>
                    
                    <p className="text-xs text-on-surface-variant/85 font-semibold mt-2.5 max-w-2xl leading-relaxed">
                      {item.desc}
                    </p>
                    
                    <p className="text-[9px] text-slate-400 font-bold mt-2 flex items-center gap-1">
                      <span className="material-symbols-outlined text-[12px]">calendar_today</span>
                      <span>Submitted: {item.date}</span>
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 shrink-0 ml-auto sm:ml-auto">
                  <span className={`text-[10px] font-extrabold uppercase px-3 py-1.5 rounded-full border shadow-inner ${
                    item.status === "Resolved" 
                      ? "bg-emerald-50 text-emerald-600 border-emerald-100" 
                      : "bg-amber-50 text-amber-600 border-amber-100"
                  }`}>
                    {item.status}
                  </span>
                  
                  {item.status !== "Resolved" ? (
                    <button
                      onClick={() => handleResolve(item.id, item.sender)}
                      className="px-5 py-2.5 bg-primary text-on-primary hover:brightness-105 font-bold rounded-xl text-xs shadow-md shadow-primary/10 transition-all flex items-center gap-1.5 cursor-pointer active:scale-95"
                    >
                      <span className="material-symbols-outlined text-[14px]">done_all</span>
                      <span>Resolve Query</span>
                    </button>
                  ) : (
                    <span className="text-emerald-500 font-bold text-xs flex items-center gap-1 px-4 py-2 bg-emerald-50/50 rounded-xl border border-emerald-100/50">
                      <span className="material-symbols-outlined text-[16px]">check_circle</span>
                      <span>Resolved</span>
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
