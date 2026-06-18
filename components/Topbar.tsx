export default function Topbar() {
  return (
    <div className="topbar">
      <div className="logo">
        <div className="logo-icon">🎓</div>

        <div className="logo-text">
          Veda<span>Bot</span>
        </div>

        <div className="role-badge">Teacher Mode</div>
      </div>

      <div className="topbar-right">
        <div className="status-dot"></div>

        <span className="status-text">
          Groq AI • Connected
        </span>
      </div>
    </div>
  );
}