"use client";

import { useState } from "react";
import { Calendar, Clock, User, CheckCircle2, MessageSquare } from "lucide-react";

const styleBlock = (
  <style>{`
    .doubt-form-container {
      margin-top: 12px;
      width: 100%;
      background: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 20px;
      padding: 16px;
      box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.05);
      box-sizing: border-box;
      font-family: 'Plus Jakarta Sans', -apple-system, sans-serif;
      text-align: left;
    }
    
    .dark .doubt-form-container {
      background: #111318;
      border-color: #1e2433;
      box-shadow: none;
    }

    .doubt-form-header {
      border-bottom: 1px solid #f1f5f9;
      padding-bottom: 10px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 12px;
    }
    
    .dark .doubt-form-header {
      border-color: #1e2433;
    }

    .doubt-form-title {
      font-size: 14px;
      font-weight: 850;
      color: #2563eb;
      margin: 0;
      letter-spacing: -0.01em;
    }
    
    .dark .doubt-form-title {
      color: #38bdf8;
    }

    .doubt-form-desc {
      font-size: 11px;
      color: #64748b;
      margin: 4px 0 0 0;
      font-weight: 500;
    }
    
    .dark .doubt-form-desc {
      color: #6b7280;
    }

    .doubt-form-icon {
      width: 36px;
      height: 36px;
      background-color: #eff6ff;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #2563eb;
    }
    
    .dark .doubt-form-icon {
      background-color: #0b2535;
      color: #38bdf8;
    }

    .doubt-form-group {
      margin-bottom: 14px;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .doubt-form-label {
      font-size: 10px;
      font-weight: 700;
      color: #64748b;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      display: flex;
      align-items: center;
      gap: 6px;
    }
    
    .dark .doubt-form-label {
      color: #6b7280;
    }

    .doubt-form-input {
      width: 100%;
      font-size: 12.5px;
      font-weight: 500;
      padding: 12px 14px;
      border-radius: 12px;
      border: 1px solid #cbd5e1;
      background-color: #f8fafc;
      color: #1e293b;
      outline: none;
      transition: all 0.2s ease;
      box-sizing: border-box;
      font-family: inherit;
    }
    
    .dark .doubt-form-input {
      border-color: #1e2433;
      background-color: #181c24;
      color: #e8eaf0;
    }

    .doubt-form-input:focus {
      border-color: #3b82f6;
      background-color: #ffffff;
      box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
    }
    
    .dark .doubt-form-input:focus {
      border-color: #38bdf8;
      background-color: #111318;
      box-shadow: 0 0 0 3px rgba(56, 189, 248, 0.15);
    }

    select.doubt-form-input {
      appearance: none;
      background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
      background-repeat: no-repeat;
      background-position: right 14px center;
      background-size: 14px;
      padding-right: 40px;
      cursor: pointer;
    }
    
    .dark select.doubt-form-input {
      background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%236b7280' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
    }

    textarea.doubt-form-input {
      resize: none;
      min-height: 60px;
    }

    .doubt-form-btn {
      width: 100%;
      font-size: 12.5px;
      font-weight: 750;
      color: #ffffff;
      background: linear-gradient(135deg, #2563eb, #1d4ed8);
      border: none;
      padding: 13px;
      border-radius: 12px;
      cursor: pointer;
      transition: all 0.2s ease;
      box-shadow: 0 4px 12px rgba(37, 99, 235, 0.15);
      font-family: inherit;
      margin-top: 6px;
    }

    .doubt-form-btn:hover {
      background: linear-gradient(135deg, #1d4ed8, #1e40af);
      transform: translateY(-1px);
      box-shadow: 0 6px 16px rgba(37, 99, 235, 0.25);
    }

    .doubt-form-btn:active {
      transform: translateY(0);
    }

    /* Success State Styling */
    .doubt-success-container {
      margin-top: 16px;
      width: 100%;
      background: #f0fdf4;
      border: 1px solid #bbf7d0;
      border-radius: 24px;
      padding: 20px;
      box-sizing: border-box;
      font-family: 'Plus Jakarta Sans', -apple-system, sans-serif;
      text-align: left;
    }
    
    .dark .doubt-success-container {
      background: #09331a;
      border-color: #0f5128;
    }

    .doubt-success-header {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 14px;
    }

    .doubt-success-icon-container {
      width: 36px;
      height: 36px;
      background-color: #dcfce7;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #16a34a;
    }

    .doubt-success-title {
      font-size: 14px;
      font-weight: 800;
      color: #15803d;
      margin: 0;
    }

    .doubt-success-subtitle {
      font-size: 11px;
      color: #166534;
      margin: 2px 0 0 0;
      font-weight: 500;
    }

    .doubt-success-card {
      background: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 16px;
      padding: 14px;
      margin-bottom: 14px;
    }
    
    .dark .doubt-success-card {
      background: #181c24;
      border-color: #1e2433;
    }

    .doubt-success-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 8px 0;
      border-bottom: 1px solid #f1f5f9;
      font-size: 12px;
      color: #475569;
    }
    
    .dark .doubt-success-row {
      border-color: #1e2433;
      color: #9ca3af;
    }

    .doubt-success-row:last-child {
      border-bottom: none;
    }

    .doubt-success-row span:first-child {
      font-weight: 600;
    }

    .doubt-success-row span:last-child {
      font-weight: 700;
      color: #1e293b;
    }
    
    .dark .doubt-success-row span:last-child {
      color: #e8eaf0;
    }

    .doubt-success-badge {
      background-color: #dcfce7;
      color: #15803d;
      padding: 3px 8px;
      border-radius: 6px;
      font-size: 11px;
    }

    .doubt-success-doubt-section {
      padding-top: 10px;
      border-top: 1px solid #f1f5f9;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    
    .dark .doubt-success-doubt-section {
      border-color: #1e2433;
    }

    .doubt-success-doubt-section span {
      font-weight: 600;
      font-size: 12px;
      color: #475569;
    }

    .doubt-success-doubt-text {
      font-style: italic;
      background-color: #f8fafc;
      border: 1px solid #e2e8f0;
      padding: 10px;
      border-radius: 10px;
      font-size: 12px;
      color: #334155;
      margin: 0;
    }
    
    .dark .doubt-success-doubt-text {
      background-color: #111318;
      border-color: #1e2433;
      color: #cbd5e1;
    }

    .doubt-success-footer {
      font-size: 11px;
      color: #166534;
      text-align: center;
      font-weight: 550;
      margin: 0;
    }
  `}</style>
);

export default function DoubtRequestForm() {
  const [selectedMentor, setSelectedMentor] = useState("Mrs. Sharma (Mathematics)");
  const [requestedTime, setRequestedTime] = useState("");
  const [reason, setReason] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const mentors = [
    { name: "Mrs. Sharma (Mathematics)", role: "Subject Mentor & Faculty" },
    { name: "Dr. Roy (Physics)", role: "Concerned Faculty" },
    { name: "Miss Ananya (Chemistry)", role: "Subject Mentor" },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!requestedTime.trim()) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="doubt-success-container">
        <div className="doubt-success-header">
          <div className="doubt-success-icon-container">
            <CheckCircle2 size={18} className="stroke-[2.5]" />
          </div>
          <div>
            <h4 className="doubt-success-title">Request Sent to Mam!</h4>
            <p className="doubt-success-subtitle">We have submitted your request</p>
          </div>
        </div>

        <div className="doubt-success-card">
          <div className="doubt-success-row">
            <span>Teacher</span>
            <span>{selectedMentor}</span>
          </div>
          <div className="doubt-success-row">
            <span>Requested Time</span>
            <span className="doubt-success-badge">{requestedTime}</span>
          </div>
          {reason.trim() && (
            <div className="doubt-success-doubt-section">
              <span>Your Doubt:</span>
              <p className="doubt-success-doubt-text">"{reason}"</p>
            </div>
          )}
        </div>

        <p className="doubt-success-footer">
          Mam will check her schedule and reply with her availability shortly.
        </p>

        {styleBlock}
      </div>
    );
  }

  return (
    <div className="doubt-form-container">
      <div className="doubt-form-header">
        <div>
          <h4 className="doubt-form-title">Request 1:1 Doubt Session</h4>
          <p className="doubt-form-desc">Ask Mam when she is free to clear your doubt</p>
        </div>
        <div className="doubt-form-icon">
          <MessageSquare size={16} />
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-1">
        <div className="doubt-form-group">
          <label className="doubt-form-label">
            <User size={12} />
            Select Teacher
          </label>
          <select
            value={selectedMentor}
            onChange={(e) => setSelectedMentor(e.target.value)}
            className="doubt-form-input"
          >
            {mentors.map((m, i) => (
              <option key={i} value={m.name}>
                {m.name} ({m.role})
              </option>
            ))}
          </select>
        </div>

        <div className="doubt-form-group">
          <label className="doubt-form-label">
            <Clock size={12} />
            Suggested Time / Date
          </label>
          <input
            type="text"
            placeholder="e.g. Tomorrow at 5 PM, or when you are free"
            value={requestedTime}
            onChange={(e) => setRequestedTime(e.target.value)}
            className="doubt-form-input"
            required
          />
        </div>

        <button type="submit" className="doubt-form-btn">
          Ask Mam for Availability
        </button>
      </form>

      {styleBlock}
    </div>
  );
}
