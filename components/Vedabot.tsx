"use client";

import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { X, Send } from "lucide-react";

export default function Vedabot() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [showTooltip, setShowTooltip] = useState(true);
  const [inputValue, setInputValue] = useState("");
  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "Hi there! 👋 I'm Veda, the Vedaleo AI Assistant. I can answer your questions about our platform or help you schedule a personalized demo. How can I help you today?",
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Auto-scroll chat area to bottom when messages update
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping]);

  // Hide strictly on login page
  if (pathname === "/login" || pathname?.startsWith("/login")) {
    return null;
  }

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMessage = {
      sender: "user",
      text: inputValue,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    };

    setMessages((prev) => [...prev, userMessage]);
    const userQuery = inputValue.toLowerCase();
    setInputValue("");
    setIsTyping(true);

    // Dynamic mock response after a brief premium thinking delay
    setTimeout(() => {
      let reply = "";
      if (userQuery.includes("course") || userQuery.includes("class") || userQuery.includes("subject")) {
        reply = "Vedaleo offers fully tailored, custom curriculums designed around each student's unique needs! We support grades K-12 in Mathematics, Physics, Data Science, and Computer Programming with 1:1 Live sessions and advanced interactive virtual simulators. Would you like to schedule a free demo session?";
      } else if (userQuery.includes("demo") || userQuery.includes("book") || userQuery.includes("schedule")) {
        reply = "I'd love to help you book a demo class! 📅 You can click the 'Book a Demo' button in the navigation header, or let me know your grade and preferred subject, and I can request our master instructors to schedule it for you right away!";
      } else if (userQuery.includes("quantum") || userQuery.includes("physics") || userQuery.includes("mechanics") || userQuery.includes("simulat")) {
        reply = "Our Theoretical Physics modules feature interactive lab simulators! For example, in our Wave-Particle Duality simulator, students can manipulate photon wavelengths and slit sizes in real-time to watch diffraction wave patterns appear. You can experience this firsthand under the 'My Subjects' panel in the student portal!";
      } else if (userQuery.includes("price") || userQuery.includes("cost") || userQuery.includes("fee")) {
        reply = "Our personalized K-12 custom-curriculum 1:1 sessions start from just $15/hour! This includes a dedicated master teacher, access to all virtual lab engines and simulators, and our intelligent 24/7 AI learning companions.";
      } else if (userQuery.includes("hello") || userQuery.includes("hi") || userQuery.includes("hey")) {
        reply = "Hello! 👋 I'm Veda, the Vedaleo learning companion. I can tell you about our tailored curriculums, pricing, interactive science simulators, or help you schedule a demo with a teacher. How can I help you today?";
      } else {
        reply = "That's a wonderful question! 🚀 Vedaleo is built to be the next-generation AI-powered K-12 learning management system, connecting students, teachers, and administrators. Let me know if you would like me to guide you to our portal features or help schedule a demo with a teacher!";
      }

      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: reply,
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
        }
      ]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <>
      {/* FLOATING ACTION BUTTON CONTAINER */}
      <div className="fixed bottom-6 right-6 z-[999] flex items-center justify-end">
        {/* DISMISSIBLE WELCOME TOOLTIP */}
        {showTooltip && !open && (
          <div className="absolute right-20 bottom-1 bg-white rounded-2xl p-4 shadow-2xl border border-slate-100 w-72 flex items-start gap-3 animate-in slide-in-from-right-4 duration-300">
            <div className="flex-grow text-left">
              <p className="text-xs font-bold text-slate-800">Ask Veda anything!</p>
              <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                Get instant answers about our courses and portal.
              </p>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowTooltip(false);
              }}
              className="text-slate-300 hover:text-slate-500 transition-colors shrink-0"
              aria-label="Dismiss tooltip"
            >
              <X size={14} />
            </button>
          </div>
        )}

        {/* FAB WHITE CIRCLE BUTTON */}
        <button
          onClick={() => {
            setOpen(true);
            setShowTooltip(false);
          }}
          className="w-16 h-16 rounded-full bg-white border border-slate-100 flex items-center justify-center shadow-[0_12px_40px_-8px_rgba(0,139,229,0.25)] hover:shadow-[0_16px_48px_-6px_rgba(0,139,229,0.35)] cursor-pointer hover:scale-105 active:scale-95 transition-all relative z-50 overflow-visible"
          aria-label="Open chat assistant"
        >
          <img
            src="/logo.jpg"
            alt="Veda AI Lion Logo"
            className="w-11 h-11 rounded-full object-contain"
          />
          {/* Blue notification dot */}
          <span className="absolute top-0 right-0 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#008be5] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-[#008be5] border-2 border-white"></span>
          </span>
        </button>
      </div>

      {/* CHAT ASSISTANT FULL SCREEN MODAL */}
      {open && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[9999] flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-2xl h-[600px] rounded-[2rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.12)] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200 border border-slate-100/50">
            {/* MODAL HEADER */}
            <div className="px-8 py-5 border-b border-slate-100 bg-white flex justify-between items-center shrink-0">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 bg-slate-50 rounded-full border border-slate-100 flex items-center justify-center shadow-inner">
                  <img
                    src="/logo.jpg"
                    alt="Veda"
                    className="w-8 h-8 rounded-full object-contain"
                  />
                </div>
                <div className="text-left">
                  <h3 className="text-sm font-bold text-slate-800 leading-none">Veda AI Assistant</h3>
                  <span className="text-[10px] text-slate-400 font-bold mt-1.5 block leading-none">
                    Typically replies instantly
                  </span>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="w-9 h-9 hover:bg-slate-100 text-slate-400 hover:text-slate-600 rounded-full flex items-center justify-center transition-all"
                aria-label="Close assistant"
              >
                <X size={20} />
              </button>
            </div>

            {/* CHAT LOG SCREEN */}
            <div className="flex-1 overflow-y-auto p-6 bg-slate-50/20 space-y-6 scrollbar-thin scrollbar-thumb-slate-200/80">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex gap-3 items-end ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  {msg.sender === "ai" && (
                    <div className="w-8 h-8 rounded-full border border-slate-100 flex items-center justify-center bg-white shadow-sm shrink-0 mb-1">
                      <img
                        src="/logo.jpg"
                        alt="Veda"
                        className="w-6 h-6 rounded-full object-contain"
                      />
                    </div>
                  )}
                  <div className="space-y-1.5 max-w-md">
                    <div
                      className={`px-5 py-4 rounded-3xl text-sm leading-relaxed shadow-sm ${
                        msg.sender === "user"
                          ? "bg-[#008be5] text-white rounded-br-md font-semibold animate-in slide-in-from-bottom-2 duration-200"
                          : "bg-white border border-slate-100/80 text-slate-700 rounded-tl-md font-medium"
                      }`}
                    >
                      {msg.text}
                    </div>
                    <span
                      className={`text-[9px] text-slate-400 font-bold block px-2 leading-none ${
                        msg.sender === "user" ? "text-right" : "text-left"
                      }`}
                    >
                      {msg.time}
                    </span>
                  </div>
                </div>
              ))}

              {/* Bot typing bubble indicator */}
              {isTyping && (
                <div className="flex gap-3 items-end justify-start">
                  <div className="w-8 h-8 rounded-full border border-slate-100 flex items-center justify-center bg-white shadow-sm shrink-0 mb-1">
                    <img
                      src="/logo.jpg"
                      alt="Veda"
                      className="w-6 h-6 rounded-full object-contain"
                    />
                  </div>
                  <div className="bg-white border border-slate-100/80 px-6 py-4 rounded-3xl rounded-tl-md shadow-sm flex items-center gap-1">
                    <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-75" />
                    <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-150" />
                    <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-300" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* INPUT BAR */}
            <div className="p-5 border-t border-slate-100 bg-white flex gap-3 items-center shrink-0">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder="Type your message..."
                className="flex-1 bg-slate-50/50 hover:bg-slate-50/80 focus:bg-white border border-slate-200/80 rounded-2xl px-5 py-3.5 text-sm focus:ring-4 focus:ring-primary/10 focus:border-[#008be5] transition-all text-slate-800 outline-none font-medium"
              />
              <button
                onClick={handleSend}
                className="bg-[#008be5] hover:bg-[#0077d6] text-white w-12 h-12 rounded-full flex items-center justify-center shrink-0 shadow-md transition-all active:scale-95"
                aria-label="Send message"
              >
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}