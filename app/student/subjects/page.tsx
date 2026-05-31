"use client";

import React, { useState } from "react";

export default function StudentSubjects() {
  const [activeTab, setActiveTab] = useState("Simulator");
  const [chatMessage, setChatMessage] = useState("");
  const [messages, setMessages] = useState([
    { user: "Dr. Julian Thorne", role: "Instructor", text: "Welcome to today's lab. Please check the simulator tab to test lattice diffraction.", time: "10:15 AM", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuC5VOlMrltE34dkKpEHO8LXYsTn2xAmb2ZaRx7jD-1GRyrQNwdy-GkwMvXacuk8Vz0rnu3hmi3KAz_zsc6t-7zG-R2nAWsK0qACLCxe5P9rNKM65Aoew3o8Ap3L3A5BKnbxBgJKU0cCaLh_k9tWo8EMlVqEs4qvu3EVdY0xmjmuiOluFYv75U4ORHaHuWQWGeJuw3MVtIJMvTX8EVeU3JCDN2-agb8YhXL7hCytpM2Kh7nnyZR4JYwfCaD_P3tmrS08yqmm1JmTfsA" },
    { user: "Mikhail Volkov", role: "AI Assistant", text: "I've uploaded the formula cheat-sheet for double-slit calculation in the files tab.", time: "10:17 AM", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuAYCRCpMDQxH3mvUtDho8e6ZoPJmcaaQLwqUnXffzF-KPqVaxi2jkKCJ9dGJb17yQaUFZSSAytKsVe1B2Z8slzljUqfFUJtjDokpIKa8nRwpsIkiyq9taWiz05U6pODKVyHzjzKISOzXXBwGlWWSvDREDjn0A8gbyyd30tR-qjVncDd0x2Bapx2cjxCkpn0NrCo2aQePAnSN00X8jJ2u7H4hWUNmiwvlHhojr19sOabt67jJ9C30SBXZAVtAVLsj32lYboh93BMyTQ" },
    { user: "Sarah Jenkins", role: "Student", text: "The interference patterns align perfectly with the predicted wave equation! Outstanding.", time: "10:20 AM", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuB8DJlHeerwgGZgYo5e3DpBYn1_AippqLGx8Bn1RJrqQo1Un5aUlAPNNlEyitq3W90aCkWwyqTWJ2I0Pau3_l4XUuOeYCb6mEb4XQONOTtYL6eSPhQF3aVrq3kfnTiEdikSDIG-g_Ru-9vyaY9CziS2x0UNGsBD7mPjZWcvt3HS6qK87Ie7lbsQ0rxDONgoAIPiM19WzEYovYHBFOYAnC100jLpkAJhgoaSfoGdq19vUjN1y1BtxPJD_OjV8mP7qne2bQ3fnUQILPs" }
  ]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (chatMessage.trim()) {
      setMessages([
        ...messages,
        {
          user: "Alex Mercer",
          role: "Student",
          text: chatMessage,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCFUVGgRHW2B3rVh4yhCRg3KXJ6XPcuGG74-VylJmBE-7uJuWzoELIZOGp9rQcyicfTnonSDB3SqWhEe-RwwY3NCU2xnCIKNq_TwEfetUssaEpouKpbaH2r_NFYug6PJyY2932r9-NJD6l96lx_cY_x_FGIr6NeQQSNcn_Qg90hJ-r1dtAs9asF-NpahG4_rlkWl64Ek-y8KhmQP5d9HWLVVy3VTqg2URFBAYd3PRqDnump_hG-Cj9-F0jDPnktCuQ4gLmu0AnQqRA"
        }
      ]);
      setChatMessage("");
    }
  };

  return (
    <div className="space-y-12">
      {/* Header and Quick Stats */}
      <section className="mb-6">
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6 border-b border-slate-100 pb-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="px-3.5 py-1 bg-primary/10 text-primary text-[10px] font-extrabold uppercase tracking-widest rounded-full">
                Quantum Mechanics
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-slate-300"></span>
              <span className="text-xs text-on-surface-variant/80 font-bold">PHYSICS-301</span>
            </div>
            <h2 className="font-headline text-3xl sm:text-4xl text-on-surface font-extrabold tracking-tight">
              Wave-Particle Duality Analysis
            </h2>
          </div>
          
          <div className="flex gap-4">
            <div className="px-4 py-2 bg-slate-50 border border-slate-100 rounded-xl text-center min-w-[100px]">
              <p className="text-[10px] text-on-surface-variant uppercase font-extrabold opacity-60">Avg. Score</p>
              <p className="text-lg font-bold text-primary mt-0.5">94.8%</p>
            </div>
            <div className="px-4 py-2 bg-slate-50 border border-slate-100 rounded-xl text-center min-w-[100px]">
              <p className="text-[10px] text-on-surface-variant uppercase font-extrabold opacity-60">VedaXP Multiplier</p>
              <p className="text-lg font-bold text-secondary mt-0.5">2.5x</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Workspace Split */}
      <div className="grid grid-cols-12 gap-8">
        
        {/* Left Column: Interactive Labs / Notes Workspace */}
        <div className="col-span-12 xl:col-span-8 space-y-8">
          
          {/* Workspace Tabs */}
          <div className="flex p-1.5 bg-surface-container-low rounded-2xl border border-outline-variant/30 w-fit shrink-0 shadow-inner">
            {["Simulator", "Study Notes", "Formula Sheet"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-8 py-3 rounded-xl text-xs font-bold transition-all ${
                  activeTab === tab
                    ? "bg-white text-primary shadow-md border border-slate-100"
                    : "text-on-surface-variant hover:text-primary"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Simulator Panel */}
          {activeTab === "Simulator" && (
            <div className="light-card rounded-[2.5rem] bg-white border border-outline-variant/20 shadow-xl overflow-hidden">
              <div className="p-8 border-b border-slate-50 flex items-center justify-between">
                <div>
                  <h3 className="font-headline text-base font-extrabold text-on-surface">Lattice Diffraction Simulation</h3>
                  <p className="text-[11px] text-on-surface-variant/75 font-semibold mt-0.5">Adjust frequency and intensity parameters below</p>
                </div>
                <span className="px-4 py-1.5 rounded-full bg-[#10b981]/10 text-[#047857] text-[10px] font-extrabold uppercase tracking-wide">
                  Live Engine
                </span>
              </div>
              
              {/* Virtual diffraction pattern screen */}
              <div className="h-80 bg-slate-950 flex flex-col items-center justify-center p-8 relative">
                {/* Wave interference pattern background drawing */}
                <div className="absolute inset-0 opacity-25 bg-[radial-gradient(#008be5_1px,transparent_1px)] [background-size:16px_16px]"></div>
                
                {/* Visualizing standard double slit diffraction curves */}
                <svg className="w-full max-w-lg h-32 relative z-10" viewBox="0 0 500 100">
                  <path
                    d="M 10 50 Q 50 10 90 50 T 170 50 T 250 50 T 330 50 T 410 50 T 490 50"
                    fill="none"
                    stroke="#6063ee"
                    strokeWidth="3.5"
                    className="animate-pulse"
                  />
                  <path
                    d="M 10 50 Q 50 25 90 50 T 170 50 T 250 50 T 330 50 T 410 50 T 490 50"
                    fill="none"
                    stroke="#8792fe"
                    strokeWidth="1.5"
                    strokeDasharray="6"
                  />
                </svg>

                <p className="text-white/60 font-mono text-[11px] mt-6 relative z-10 bg-black/40 px-4 py-1.5 rounded-md border border-white/10">
                  Diffraction Maxima: λ = 520nm | d = 0.25mm | θ_n = 2.1°
                </p>
              </div>

              {/* Adjusters */}
              <div className="p-8 grid grid-cols-1 sm:grid-cols-2 gap-8 bg-slate-50/50">
                <div className="space-y-3">
                  <div className="flex justify-between text-xs font-bold text-on-surface-variant">
                    <span>Photon Wavelength (λ)</span>
                    <span className="text-primary">520 nm</span>
                  </div>
                  <input
                    type="range"
                    min="380"
                    max="750"
                    defaultValue="520"
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between text-xs font-bold text-on-surface-variant">
                    <span>Slit Width (d)</span>
                    <span className="text-primary">0.25 mm</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="100"
                    defaultValue="25"
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Study Notes Panel */}
          {activeTab === "Study Notes" && (
            <div className="light-card rounded-[2.5rem] bg-white border border-outline-variant/20 p-8 sm:p-10 shadow-xl space-y-6">
              <h3 className="font-headline text-lg font-extrabold text-on-surface">Wave-Particle Duality Core Notes</h3>
              <p className="text-on-surface-variant text-sm sm:text-base leading-relaxed opacity-90">
                Wave–particle duality is the concept in quantum mechanics that every particle or quantum entity may be described as either a particle or a wave. It expresses the inability of the classical concepts &quot;particle&quot; or &quot;wave&quot; to fully describe the behavior of quantum-scale objects.
              </p>
              <div className="p-6 rounded-2xl bg-surface-container-low border border-slate-100 space-y-3">
                <h4 className="font-extrabold text-sm text-primary">Key Breakthroughs:</h4>
                <ul className="list-disc pl-5 text-xs sm:text-sm text-on-surface-variant space-y-2 font-medium">
                  <li><strong>Albert Einstein (1905):</strong> Solved the photoelectric effect by demonstrating that light behaves as packets of energy called photons.</li>
                  <li><strong>Louis de Broglie (1924):</strong> Proposed that all matter has a wave-like nature, introducing the De Broglie wavelength equation (λ = h/p).</li>
                </ul>
              </div>
            </div>
          )}

          {/* Formula Sheet Panel */}
          {activeTab === "Formula Sheet" && (
            <div className="light-card rounded-[2.5rem] bg-white border border-outline-variant/20 p-8 sm:p-10 shadow-xl space-y-6">
              <h3 className="font-headline text-lg font-extrabold text-on-surface">Theoretical Physics Cheat-Sheet</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl border border-slate-100 flex flex-col justify-between h-36">
                  <p className="text-[10px] text-primary uppercase font-extrabold tracking-widest">Louis de Broglie Equation</p>
                  <p className="text-2xl font-bold font-mono text-center text-on-surface py-2">λ = h / p</p>
                  <p className="text-[10px] text-on-surface-variant/80 text-center font-medium">h: Planck constant | p: momentum</p>
                </div>
                <div className="p-5 rounded-2xl border border-slate-100 flex flex-col justify-between h-36">
                  <p className="text-[10px] text-secondary uppercase font-extrabold tracking-widest">Planck-Einstein Relation</p>
                  <p className="text-2xl font-bold font-mono text-center text-on-surface py-2">E = h · ν</p>
                  <p className="text-[10px] text-on-surface-variant/80 text-center font-medium">E: photon energy | ν: frequency</p>
                </div>
              </div>
            </div>
          )}

          {/* Downloadable Syllabus Resources */}
          <div className="space-y-6">
            <h3 className="font-headline text-lg font-extrabold text-on-surface">Classroom Resources</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl border border-slate-100 flex items-center justify-between bg-white shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-error/10 text-error flex items-center justify-center">
                    <span className="material-symbols-outlined">picture_as_pdf</span>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-on-surface truncate max-w-[150px]">Lab_Lattice_diffraction.pdf</p>
                    <p className="text-[10px] text-on-surface-variant opacity-70 mt-0.5">2.4 MB • PDF Document</p>
                  </div>
                </div>
                <button className="p-2 hover:bg-slate-50 rounded-lg text-primary">
                  <span className="material-symbols-outlined">download</span>
                </button>
              </div>
              <div className="p-5 rounded-2xl border border-slate-100 flex items-center justify-between bg-white shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center">
                    <span className="material-symbols-outlined">description</span>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-on-surface truncate max-w-[150px]">Syllabus_Physics301.docx</p>
                    <p className="text-[10px] text-on-surface-variant opacity-70 mt-0.5">512 KB • Word File</p>
                  </div>
                </div>
                <button className="p-2 hover:bg-slate-50 rounded-lg text-primary">
                  <span className="material-symbols-outlined">download</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Class Chat Panel */}
        <div className="col-span-12 xl:col-span-4 space-y-8">
          <div className="light-card rounded-[2.5rem] bg-white border border-outline-variant/20 shadow-xl overflow-hidden flex flex-col h-[520px]">
            <div className="p-6 border-b border-slate-50 flex items-center justify-between shrink-0">
              <div>
                <h3 className="font-headline text-sm font-extrabold text-on-surface">Classroom Chat</h3>
                <p className="text-[10px] text-on-surface-variant/80 font-bold mt-0.5">Interact with classmates &amp; mentors</p>
              </div>
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10b981] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#10b981]"></span>
              </span>
            </div>
            
            {/* Messages scrolling view */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin">
              {messages.map((msg, idx) => (
                <div key={idx} className="flex gap-3">
                  <img
                    alt={msg.user}
                    className="w-9 h-9 rounded-full object-cover shrink-0 border border-primary/10"
                    src={msg.avatar}
                  />
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-on-surface truncate">{msg.user}</span>
                      <span className={`text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded-md ${
                        msg.role === "Instructor" ? "bg-primary/10 text-primary" :
                        msg.role === "AI Assistant" ? "bg-secondary/10 text-secondary" :
                        "bg-slate-100 text-on-surface-variant"
                      }`}>
                        {msg.role}
                      </span>
                      <span className="text-[9px] text-on-surface-variant/50 font-medium">{msg.time}</span>
                    </div>
                    <p className="text-xs text-on-surface-variant leading-relaxed font-medium bg-slate-50/50 p-2.5 rounded-xl border border-slate-100">
                      {msg.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Chat message input form */}
            <form onSubmit={handleSendMessage} className="p-4 border-t border-slate-50 bg-slate-50/30 flex gap-2 shrink-0">
              <input
                className="flex-grow bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-xs focus:ring-2 focus:ring-primary/20 placeholder:text-slate-400"
                placeholder="Type your question..."
                value={chatMessage}
                onChange={(e) => setChatMessage(e.target.value)}
                type="text"
              />
              <button className="bg-primary hover:bg-primary/95 text-on-primary w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-md">
                <span className="material-symbols-outlined text-[18px]">send</span>
              </button>
            </form>
          </div>

          {/* AI Helper Banner */}
          <div className="p-6 rounded-[2rem] bg-gradient-to-tr from-secondary/5 to-primary/5 border border-primary/10 space-y-4 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-secondary text-[24px]">auto_awesome</span>
              <h4 className="font-headline text-xs font-extrabold uppercase text-secondary tracking-wider">Mikhail AI Companion</h4>
            </div>
            <p className="text-xs text-on-surface-variant leading-relaxed font-medium">
              Stuck on De Broglie calculations? Click to launch a step-by-step diagnostic breakdown.
            </p>
            <button className="bg-secondary hover:brightness-105 text-on-secondary px-5 py-2.5 rounded-xl font-bold text-[10px] uppercase tracking-wider transition-all">
              Launch Diagnostic
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}