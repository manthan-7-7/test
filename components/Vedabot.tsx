"use client";

import { useState, useRef, useEffect } from "react";
import { Bot, X, Send, Lock } from "lucide-react";
import { loginTeacher } from "@/actions/auth";
import DoubtRequestForm from "./DoubtRequestForm";

interface Message {
  role: "user" | "bot";
  content: string;
}

const getWelcomeMessage = (role: "student" | "teacher" | "admin") => {
  if (role === "admin") {
    return "Hello, Admin. I am <strong>Vedabot</strong> — your Admin Command Console. System diagnostic mode is active. Let me know which system parameters to check.";
  }
  if (role === "teacher") {
    return "Greetings Professor. I am <strong>Vedabot</strong> — your AI Teaching Assistant. Enter your administrative commands (such as starting classes, compiling attendance, posting assignments) to begin.";
  }
  return "Hello, I am <strong>Vedabot</strong>, your academic Socratic assistant. Please ask any academic question to begin our conceptual exploration.";
};

export default function Vedabot() {
  const [open, setOpen] = useState(false);
  const [role] = useState<"student" | "teacher" | "admin">("student");
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "bot",
      content: getWelcomeMessage("student")
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);



  useEffect(() => {
    if (open) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, open]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userText = input.trim();

    // Privacy and Safety Check (detect names, emails, phone numbers)
    const personalInfoRegex = /(?:my name is|i am called|my email is|my phone is|\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b|\b\d{10}\b)/i;
    if (personalInfoRegex.test(userText)) {
      setMessages((prev) => [
        ...prev,
        {
          role: "user",
          content: userText
        },
        {
          role: "bot",
          content: "<strong style='color: #ef4444;'>Security Notice:</strong> Please do not enter any personal details in Vedabot. Your message was not processed for privacy reasons."
        }
      ]);
      setInput("");
      return;
    }

    const userMessage: Message = {
      role: "user",
      content: userText
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userText,
          history: messages,
          role: role
        })
      });

      if (!response.ok) {
        throw new Error("API request failed");
      }

      const data = await response.json();
      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          content: data.content
        }
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          content: "<em>An error occurred while connecting to the academic server. Please try again.</em>"
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      sendMessage();
    }
  };



  return (
    <>
      {/* FLOAT BUTTON */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-50 bg-white hover:bg-slate-50 text-blue-600 border border-slate-200/80 w-16 h-16 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-105"
      >
        {open ? <X size={28} className="text-blue-600" /> : <Bot size={28} className="text-blue-600" />}
      </button>

      {/* CHAT WINDOW */}
      {open && (
        <div className="fixed bottom-28 right-6 z-50 w-[380px] h-[600px] bg-white rounded-[32px] shadow-2xl border border-slate-200/80 flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-12 duration-200">
          
          {/* HEADER */}
          <div className="bg-white text-slate-800 p-5 flex items-center justify-between border-b border-slate-100 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-50 rounded-2xl flex items-center justify-center shadow-inner">
                <Bot size={22} className="text-blue-600" />
              </div>
              <div>
                <h2 className="text-lg font-bold tracking-tight text-slate-900">
                  {role === "admin" ? "Vedabot Admin" : role === "teacher" ? "Vedabot Teacher" : "Vedabot Student"}
                </h2>
                <p className="text-slate-400 text-xs mt-0.5 font-medium">
                  {role === "admin" ? "System Command Console" : role === "teacher" ? "AI Teaching Assistant" : "Academic Socratic Assistant"}
                </p>
              </div>
            </div>
          </div>

          {/* CHAT AREA */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-slate-50/50">
            {messages.map((msg, idx) => {
              const isDoubtCard = msg.role === "bot" && msg.content.includes("Personalized 1:1 Session");
              let textBefore = msg.content;
              if (isDoubtCard) {
                const cardIndex = msg.content.indexOf("<div class=");
                if (cardIndex !== -1) {
                  textBefore = msg.content.substring(0, cardIndex);
                }
              }

              return (
                <div key={idx} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div className="max-w-[85%] flex flex-col items-start">
                    <div
                      className={`px-5 py-3.5 rounded-[22px] w-full text-[14px] leading-relaxed shadow-sm
                        ${msg.role === "user"
                          ? "bg-blue-600 text-white rounded-br-md self-end"
                          : "bg-white border border-slate-200 text-slate-800 rounded-bl-md"
                        }
                      `}
                      dangerouslySetInnerHTML={{ __html: textBefore }}
                    />
                    {isDoubtCard && <DoubtRequestForm />}
                  </div>
                </div>
              );
            })}

            {loading && (
              <div className="flex justify-start">
                <div className="bg-white border border-slate-200 px-5 py-4 rounded-[22px] rounded-bl-md shadow-sm flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></span>
                  <span className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></span>
                  <span className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* INPUT */}
          <div className="p-4 border-t bg-white flex flex-col gap-2">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Ask Vedabot..."
                className="flex-1 border border-slate-200 rounded-2xl px-5 py-3.5 outline-none focus:border-blue-500 transition-colors text-sm bg-slate-50/50 focus:bg-white"
                disabled={loading}
              />
              <button
                onClick={sendMessage}
                disabled={loading}
                className="bg-blue-600 text-white w-14 rounded-2xl flex items-center justify-center hover:bg-blue-700 transition-all active:scale-95 disabled:bg-slate-300 shadow-md shadow-blue-500/10"
              >
                <Send size={18} />
              </button>
            </div>
            <p className="text-[10px] text-red-500 text-center select-none font-semibold mt-1">
              ⚠️ Disclaimer: Please do not share any personal details.
            </p>
          </div>

        </div>
      )}
    </>
  );
}