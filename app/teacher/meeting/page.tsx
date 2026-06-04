"use client";

import React, { useState, Suspense } from "react";

function TeacherMeetingLobbyContent() {
  const [roomCode, setRoomCode] = useState("");

  // Generate a random room code and open the room in a new tab
  const startNewMeeting = () => {
    const code = `VED-MEET-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
    // Initialize room values in localStorage
    localStorage.setItem(`whiteboard_editable_${code}`, "false");
    localStorage.setItem(`whiteboard_shared_${code}`, "true");
    localStorage.removeItem(`whiteboard_canvas_${code}`);
    
    // Open room page in a new tab
    window.open(`/teacher/meeting/room?code=${code}`, "_blank");
  };

  // Join existing room by opening the room in a new tab
  const joinExistingMeeting = (e: React.FormEvent) => {
    e.preventDefault();
    if (roomCode.trim()) {
      const cleanCode = roomCode.trim().toUpperCase();
      window.open(`/teacher/meeting/room?code=${cleanCode}`, "_blank");
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-10 py-12">
      {/* Lobby Header */}
      <section className="text-center space-y-4">
        <div className="inline-flex p-3.5 bg-primary/10 text-primary rounded-3xl border border-primary/20 shadow-md">
          <span className="material-symbols-outlined text-[36px]">co_present</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-on-surface font-headline">
          Collaborative Board Room
        </h1>
        <p className="text-on-surface-variant max-w-xl mx-auto text-sm sm:text-base leading-relaxed opacity-85 font-semibold">
          Launch instant video conferences with real-time synchronized whiteboard graphics. Collaborate with colleagues or invite students to sketch.
        </p>
      </section>

      {/* Action Panel Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
        {/* Card 1: Start New Room */}
        <div className="bg-white rounded-[2.5rem] border border-outline-variant/30 p-8 sm:p-10 flex flex-col items-center justify-between text-center space-y-6 shadow-md hover:shadow-xl transition-all duration-350 bg-gradient-to-br from-white to-slate-50/10">
          <div className="w-16 h-16 rounded-full bg-primary/5 flex items-center justify-center text-primary border border-primary/10 shadow-inner">
            <span className="material-symbols-outlined text-[32px]">add_box</span>
          </div>
          <div className="space-y-2">
            <h3 className="font-headline text-lg font-extrabold text-on-surface">Start Instant Session</h3>
            <p className="text-on-surface-variant text-xs leading-relaxed opacity-80 max-w-xs font-medium">
              Create a fresh collaborative room. You can copy the code to share with other participants.
            </p>
          </div>
          <button
            onClick={startNewMeeting}
            className="w-full py-4.5 bg-primary text-on-primary font-extrabold text-xs rounded-2xl hover:brightness-105 active:scale-98 transition-all shadow-md shadow-primary/15 flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-[16px]">sensors</span>
            <span>Launch Meeting Room</span>
          </button>
        </div>

        {/* Card 2: Join Existing Room */}
        <form
          onSubmit={joinExistingMeeting}
          className="bg-white rounded-[2.5rem] border border-outline-variant/30 p-8 sm:p-10 flex flex-col items-center justify-between text-center space-y-6 shadow-md hover:shadow-xl transition-all duration-350"
        >
          <div className="w-16 h-16 rounded-full bg-secondary/5 flex items-center justify-center text-secondary border border-secondary/10 shadow-inner">
            <span className="material-symbols-outlined text-[32px]">key</span>
          </div>
          <div className="space-y-2 w-full">
            <h3 className="font-headline text-lg font-extrabold text-on-surface">Join Session Code</h3>
            <p className="text-on-surface-variant text-xs leading-relaxed opacity-80 max-w-xs mx-auto font-medium">
              Enter an existing Room Code to re-connect or join another host's collaboration room.
            </p>
          </div>
          <div className="w-full space-y-4">
            <input
              type="text"
              placeholder="VED-MEET-XXXXXX"
              value={roomCode}
              onChange={(e) => setRoomCode(e.target.value)}
              className="w-full border-2 border-outline-variant/20 focus:ring-4 focus:ring-secondary/10 focus:border-secondary rounded-2xl py-4.5 text-center font-mono uppercase text-sm text-on-surface placeholder:opacity-40 transition-all font-bold"
              required
            />
            <button
              type="submit"
              className="w-full py-4.5 bg-secondary text-on-secondary font-extrabold text-xs rounded-2xl hover:brightness-105 active:scale-98 transition-all shadow-md shadow-secondary/15 flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-[16px]">login</span>
              <span>Enter Collaboration</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function TeacherMeeting() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center p-8 bg-slate-950 text-slate-400">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-xs font-bold uppercase tracking-widest text-slate-500 animate-pulse">
          Loading lobby...
        </p>
      </div>
    }>
      <TeacherMeetingLobbyContent />
    </Suspense>
  );
}
