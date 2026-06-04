"use client";

import React, { useState, Suspense } from "react";

function StudentMeetingLobbyContent() {
  const [roomCode, setRoomCode] = useState("");

  // Join existing room by opening the room in a new tab
  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (roomCode.trim()) {
      const cleanCode = roomCode.trim().toUpperCase();
      window.open(`/student/meeting/room?code=${cleanCode}`, "_blank");
    }
  };

  return (
    <div className="max-w-md mx-auto space-y-8 py-12">
      {/* Lobby Header */}
      <section className="text-center space-y-4">
        <div className="inline-flex p-3.5 bg-primary/10 text-primary rounded-3xl border border-primary/20 shadow-md">
          <span className="material-symbols-outlined text-[36px]">co_present</span>
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-on-surface font-headline">
          Collaborative Board
        </h1>
        <p className="text-on-surface-variant text-sm leading-relaxed opacity-85 font-semibold">
          Connect to your instructor's or classmate's active meeting session. Participate in real-time video calls and whiteboard drawings.
        </p>
      </section>

      {/* Join Card */}
      <form
        onSubmit={handleJoin}
        className="bg-white rounded-[2.5rem] border border-outline-variant/30 p-8 sm:p-10 flex flex-col items-center justify-between text-center space-y-6 shadow-md"
      >
        <div className="w-16 h-16 rounded-full bg-primary/5 flex items-center justify-center text-primary border border-primary/10 shadow-inner">
          <span className="material-symbols-outlined text-[32px]">group</span>
        </div>
        <div className="space-y-1.5 w-full">
          <h3 className="font-headline text-base font-extrabold text-on-surface">Enter Session Code</h3>
          <p className="text-on-surface-variant text-[12px] leading-relaxed opacity-80 px-2 font-medium">
            Enter the active Room Code shared by the session presenter.
          </p>
        </div>
        <div className="w-full space-y-4">
          <input
            type="text"
            placeholder="VED-MEET-XXXXXX"
            value={roomCode}
            onChange={(e) => setRoomCode(e.target.value)}
            className="w-full border-2 border-outline-variant/20 focus:ring-4 focus:ring-primary/10 focus:border-primary rounded-2xl py-4.5 text-center font-mono uppercase text-sm text-on-surface placeholder:opacity-40 transition-all font-bold"
            required
          />
          <button
            type="submit"
            className="w-full py-4 bg-primary text-on-primary font-extrabold text-xs rounded-2xl hover:brightness-105 active:scale-98 transition-all shadow-md shadow-primary/15 flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-[16px]">sensors</span>
            <span>Join Collaboration</span>
          </button>
        </div>
      </form>
    </div>
  );
}

export default function StudentMeeting() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center p-8 bg-slate-950 text-slate-400">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-xs font-bold uppercase tracking-widest text-slate-500 animate-pulse">
          Loading student portal collaboration...
        </p>
      </div>
    }>
      <StudentMeetingLobbyContent />
    </Suspense>
  );
}
