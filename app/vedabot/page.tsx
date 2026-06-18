"use client";

import { useState, useRef, useEffect } from "react";
import { Send, Lock } from "lucide-react";
import Link from "next/link";
import { loginTeacher } from "@/actions/auth";
import DoubtRequestForm from "@/components/DoubtRequestForm";

interface Message {
  role: "user" | "bot";
  content: string;
}

// Sleek digital lion outline facing left with explicit dimensions
const LionLogo = ({ size = 28, className = "" }: { size?: number; className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 100 100"
    width={size}
    height={size}
    style={{ display: "inline-block", verticalAlign: "middle" }}
    fill="none"
    stroke="currentColor"
    strokeWidth="2.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    {/* Nose/mouth facing left */}
    <path d="M 32 46 C 32 44, 38 42, 42 38 C 45 35, 48 34, 48 30 C 48 24, 42 24, 38 27 C 32 30, 30 35, 30 40" />
    {/* Forehead & mane waves */}
    <path d="M 42 38 C 50 30, 65 34, 70 45" />
    <path d="M 70 45 C 72 50, 70 56, 65 60 C 60 64, 50 66, 42 66" />
    {/* Wavy mane lines */}
    <path d="M 48 30 C 56 22, 72 26, 78 40 C 82 50, 78 60, 70 66" />
    <path d="M 54 26 C 62 16, 80 20, 86 36 C 90 48, 86 64, 74 72" />
    <path d="M 30 40 C 30 46, 32 50, 36 54 C 40 58, 42 60, 42 66" />
    {/* Eye */}
    <circle cx="42" cy="35" r="1.5" fill="currentColor" />
  </svg>
);

const getWelcomeMessage = (role: "student" | "teacher" | "admin") => {
  if (role === "admin") {
    return "Hello, Admin. I am <strong>Vedabot</strong> — your Admin Command Console. System diagnostic mode is active. Let me know which system parameters to check.";
  }
  if (role === "teacher") {
    return "Greetings Professor. I am <strong>Vedabot</strong> — your AI Teaching Assistant. Enter your administrative commands (such as starting classes, compiling attendance, posting assignments) to begin.";
  }
  return "Hello, I am <strong>Vedabot</strong>, your academic Socratic assistant. Please ask any academic question to begin our conceptual exploration.";
};

export default function VedabotPage() {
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
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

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
    <div className="homepage-wrapper">
      {/* 100% Robust inline overrides to make it a gorgeous full-screen interface */}
      <style>{`
        body {
          background-color: #ffffff !important;
          color: #1e293b !important;
          overflow: hidden !important;
          margin: 0 !important;
          padding: 0 !important;
          font-family: 'Plus Jakarta Sans', -apple-system, sans-serif !important;
        }

        .homepage-wrapper {
          width: 100vw;
          height: 100vh;
          display: flex;
          flex-direction: column;
          box-sizing: border-box;
          position: relative;
          background-color: #ffffff;
        }

        .chat-console {
          flex: 1;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          background-color: #ffffff;
          width: 100%;
          height: 100%;
        }

        .chat-header {
          background: #ffffff;
          padding: 16px 32px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid #f1f5f9;
        }

        .header-left {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .logo-box {
          width: 44px;
          height: 44px;
          background-color: #eff6ff;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #2563eb;
        }

        .title-box h1 {
          margin: 0;
          font-size: 20px;
          font-weight: 800;
          color: #0f172a;
          letter-spacing: -0.02em;
        }

        .title-box p {
          margin: 4px 0 0 0;
          font-size: 12px;
          color: #64748b;
          font-weight: 500;
        }

        .dashboard-btn {
          font-size: 12px;
          font-weight: 700;
          color: #64748b;
          text-decoration: none;
          border: 1px solid #e2e8f0;
          padding: 8px 18px;
          border-radius: 24px;
          transition: all 0.2s;
          background: #ffffff;
        }

        .dashboard-btn:hover {
          color: #2563eb;
          border-color: #3b82f6;
          background-color: #f8fafc;
        }

        .messages-scroll {
          flex: 1;
          overflow-y: auto;
          padding: 32px 24px;
          background-color: #f8fafc;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .chat-max-width-wrapper {
          width: 100%;
          max-width: 820px;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .msg-row {
          display: flex;
          width: 100%;
        }

        .msg-row.user {
          justify-content: flex-end;
        }

        .msg-row.bot {
          justify-content: flex-start;
        }

        .chat-bubble {
          padding: 16px 22px;
          border-radius: 24px;
          max-width: 75%;
          font-size: 14px;
          line-height: 1.6;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.02);
        }

        .msg-row.user .chat-bubble {
          background-color: #2563eb;
          color: #ffffff;
          border-bottom-right-radius: 4px;
          box-shadow: 0 4px 12px rgba(37, 99, 235, 0.12);
        }

        .msg-row.bot .chat-bubble {
          background-color: #ffffff;
          color: #1e293b;
          border: 1px solid #e2e8f0;
          border-bottom-left-radius: 4px;
        }

        .loading-bubble {
          padding: 16px 22px;
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 22px;
          border-bottom-left-radius: 4px;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .dot {
          width: 7px;
          height: 7px;
          background-color: #3b82f6;
          border-radius: 50%;
          animation: dot-bounce 1.2s infinite ease-in-out;
        }

        .dot:nth-child(2) { animation-delay: 0.2s; }
        .dot:nth-child(3) { animation-delay: 0.4s; }

        @keyframes dot-bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }

        .input-panel {
          padding: 24px;
          background: #ffffff;
          border-top: 1px solid #f1f5f9;
          display: flex;
          justify-content: center;
        }

        .input-wrapper {
          display: flex;
          gap: 14px;
          width: 100%;
        }

        .chat-input {
          flex: 1;
          border: 1px solid #cbd5e1;
          border-radius: 20px;
          padding: 16px 20px;
          font-size: 14px;
          outline: none;
          background: #f8fafc;
          transition: all 0.2s;
          color: #1e293b;
        }

        .chat-input:focus {
          border-color: #3b82f6;
          background: #ffffff;
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
        }

        .send-button {
          width: 54px;
          height: 54px;
          background: #2563eb;
          color: #ffffff;
          border: none;
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s;
          box-shadow: 0 4px 12px rgba(37, 99, 235, 0.15);
        }

        .send-button:hover {
          background: #1d4ed8;
          transform: translateY(-1px);
          box-shadow: 0 6px 16px rgba(37, 99, 235, 0.25);
        }

        .send-button:active {
          transform: translateY(0);
        }

        .send-button:disabled {
          background: #94a3b8;
          cursor: not-allowed;
          box-shadow: none;
        }

        .disclaimer-text {
          text-align: center;
          font-size: 11px;
          margin-top: 10px;
          color: #ef4444;
          font-weight: 600;
          user-select: none;
          display: block;
          width: 100%;
        }

        /* Classroom/Teacher LMS Cards */
        .card {
          margin-top: 14px;
          background: #ffffff;
          border: 1px solid #cbd5e1;
          border-radius: 20px;
          padding: 18px;
          width: 100%;
          box-sizing: border-box;
          box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.05);
        }

        .card-title {
          color: #2563eb;
          font-weight: 800;
          font-size: 15px;
          margin-bottom: 12px;
          border-bottom: 1px solid #f1f5f9;
          padding-bottom: 8px;
        }

        .card-row {
          display: flex;
          justify-content: space-between;
          padding: 10px 0;
          border-bottom: 1px solid #f1f5f9;
          font-size: 13px;
          color: #475569;
        }

        .card-row:last-child {
          border-bottom: none;
        }

        .tag {
          padding: 4px 10px;
          border-radius: 999px;
          font-size: 11px;
          font-weight: 700;
        }

        .tag.green {
          background: #dcfce7;
          color: #15803d;
        }

        .tag.red {
          background: #fee2e2;
          color: #dc2626;
        }

        .tag.blue {
          background: #dbeafe;
          color: #2563eb;
        }
      `}</style>

      {/* DEDICATED CHAT PANEL CONTAINER */}
      <div className="chat-console">
        
        {/* HEADER */}
        <header className="chat-header">
          <div className="header-left">
            <div className="logo-box">
              <LionLogo size={28} />
            </div>
            <div className="title-box">
              <h1>
                {role === "admin" ? "Vedabot Admin" : role === "teacher" ? "Vedabot Teacher" : "Vedabot Student"}
              </h1>
              <p>
                {role === "admin" ? "System Command Console" : role === "teacher" ? "AI Teaching Assistant" : "Academic Socratic Study Assistant"}
              </p>
            </div>
          </div>

        </header>

        {/* MESSAGES AREA */}
        <div className="messages-scroll">
          <div className="chat-max-width-wrapper">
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
                <div
                  key={idx}
                  className={`msg-row ${msg.role === "user" ? "user" : "bot"}`}
                >
                  {isDoubtCard ? (
                    <div className="flex flex-col items-start w-full max-w-[75%]">
                      <div
                        className="chat-bubble w-full"
                        style={{ maxWidth: '100%' }}
                        dangerouslySetInnerHTML={{ __html: textBefore }}
                      />
                      <DoubtRequestForm />
                    </div>
                  ) : (
                    <div
                      className="chat-bubble"
                      dangerouslySetInnerHTML={{ __html: textBefore }}
                    />
                  )}
                </div>
              );
            })}

            {loading && (
              <div className="msg-row bot">
                <div className="loading-bubble">
                  <span className="dot" />
                  <span className="dot" />
                  <span className="dot" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* INPUT PANEL */}
        <footer className="input-panel">
          <div className="chat-max-width-wrapper">
            <div className="input-wrapper">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Ask Vedabot your academic questions..."
                className="chat-input"
                disabled={loading}
              />
              <button
                onClick={sendMessage}
                disabled={loading}
                className="send-button"
              >
                <Send size={18} />
              </button>
            </div>
            <p className="disclaimer-text">
              ⚠️ Disclaimer: Please do not enter any personal details in Vedabot.
            </p>
          </div>
        </footer>

      </div>

    </div>
  );
}
