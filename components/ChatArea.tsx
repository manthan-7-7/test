"use client";

import { useEffect, useRef, useState } from "react";
import MessageBubble from "./MessageBubble";

interface Message {
  role: "user" | "bot";
  content: string;
}

export default function ChatArea() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "bot",
      content: `
        Greetings Professor. I am <strong>Vedabot</strong> — your AI Teaching Assistant.<br/><br/>
        Please enter your administrative command — such as initiating a live class, verifying attendance,
        posting assignments, or viewing progress reports — and I will execute it.
      `,
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const quickChips = [
    "Start Physics live class now",
    "Schedule Chemistry at 5 PM tomorrow",
    "Show Rahul's progress",
    "Announce: Test is postponed tomorrow",
    "Show today's attendance",
    "Assign Newton's Laws due Friday",
  ];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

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
          content: userText,
        },
        {
          role: "bot",
          content: "<strong style='color: #ef4444;'>Security Notice:</strong> Please do not enter any personal details in Vedabot. Your message was not processed for privacy reasons.",
        }
      ]);
      setInput("");
      return;
    }

    const userMessage: Message = {
      role: "user",
      content: userText,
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
          role: "teacher"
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
          content: data.content,
        },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          content: "An error occurred while connecting to the assistant. Please try again.",
        },
      ]);
    }

    setLoading(false);
  };

  const handleKey = (
    e: React.KeyboardEvent<HTMLTextAreaElement>
  ) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  function getFallbackResponse(text: string) {
    const lower = text.toLowerCase();

    if (
      lower.includes("live") ||
      lower.includes("start") ||
      lower.includes("shuru")
    ) {
      return `
        <strong>Live Class Session Initiated</strong><br/><br/>

        <div class="card">
          <div class="card-title">Session Details</div>

          <div class="card-row">
            <span>Subject</span>
            <span>Physics</span>
          </div>

          <div class="card-row">
            <span>Status</span>
            <span class="tag red">LIVE</span>
          </div>

          <div class="card-row">
            <span>Students Joined</span>
            <span>38 Students</span>
          </div>
        </div>
      `;
    }

    if (lower.includes("attendance")) {
      return `
        <strong>Attendance Report Compiled</strong>

        <div class="card">
          <div class="card-title">Attendance</div>

          <div class="card-row">
            <span>Total Students</span>
            <span>40</span>
          </div>

          <div class="card-row">
            <span>Present</span>
            <span class="tag green">34</span>
          </div>

          <div class="card-row">
            <span>Absent</span>
            <span class="tag red">6</span>
          </div>
        </div>
      `;
    }

    if (lower.includes("assignment")) {
      return `
        <strong>Assignment Successfully Posted</strong>

        <div class="card">
          <div class="card-title">Assignment Details</div>

          <div class="card-row">
            <span>Topic</span>
            <span>Newton Laws</span>
          </div>

          <div class="card-row">
            <span>Due Date</span>
            <span>Friday</span>
          </div>

          <div class="card-row">
            <span>Status</span>
            <span class="tag blue">Published</span>
          </div>
        </div>
      `;
    }

    return `
      Command received. I am processing your request.
    `;
  }

  return (
    <div className="main">
      <div className="chat-area">

        <div className="chat-header">
          <div>
            <h2>Teacher Command Center</h2>

            <p>
              Type anything — Vedabot handles the rest
            </p>
          </div>

          <div className="groq-badge">
            ⚡ GROQ POWERED
          </div>
        </div>

        <div className="messages">
          {messages.map((msg, index) => (
            <MessageBubble
              key={index}
              role={msg.role}
              content={msg.content}
            />
          ))}

          {loading && (
            <div className="msg bot">
              <div className="avatar bot">VB</div>

              <div className="bubble">
                <div className="typing">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        <div className="input-area">

          <div className="quick-chips">
            {quickChips.map((chip, index) => (
              <button
                key={index}
                className="chip"
                onClick={() => setInput(chip)}
              >
                {chip}
              </button>
            ))}
          </div>

          <div className="input-wrap">
            <textarea
              rows={1}
              placeholder="Type your command..."
              value={input}
              onChange={(e) =>
                setInput(e.target.value)
              }
              onKeyDown={handleKey}
            />

            <button
              className="send-btn"
              onClick={sendMessage}
            >
              ➤
            </button>
          </div>
          <p className="disclaimer-text">
            ⚠️ Disclaimer: Please do not enter any personal details in Vedabot.
          </p>
        </div>
      </div>
    </div>
  );
}