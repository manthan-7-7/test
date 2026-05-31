"use client";
 
import { useEffect, useState } from "react";
 
export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);
 
  useEffect(() => {
    // Read theme from localStorage on mount
    const savedTheme = localStorage.getItem("theme");
    const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    
    if (savedTheme === "dark" || (!savedTheme && systemPrefersDark)) {
      setIsDark(true);
      document.documentElement.classList.add("dark");
    } else {
      setIsDark(false);
      document.documentElement.classList.remove("dark");
    }
  }, []);
 
  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setIsDark(false);
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setIsDark(true);
    }
  };
 
  return (
    <button
      onClick={toggleTheme}
      className="p-2.5 hover:bg-surface-container-highest/30 dark:hover:bg-slate-800/40 rounded-full transition-all text-on-surface-variant dark:text-slate-400 hover:text-primary flex items-center justify-center cursor-pointer transform hover:scale-105 active:scale-95 border border-transparent hover:border-outline-variant/10 shadow-sm bg-surface-container-low dark:bg-slate-800/20"
      aria-label="Toggle Theme"
    >
      <span className="material-symbols-outlined text-[20px] transition-transform duration-500 hover:rotate-45">
        {isDark ? "light_mode" : "dark_mode"}
      </span>
    </button>
  );
}
