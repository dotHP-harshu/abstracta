import React, { useState } from "react";
import { Sparkle, Flame, BookOpen, PenTool, Sparkles, LogOut } from "lucide-react";
import { SlFlower } from "../../components/icons/StreamlineIcons";

interface HeaderProps {
  currentTab: "generator" | "sketchbook";
  setTab: (tab: "generator" | "sketchbook") => void;
  streak: number;
  completedCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  setTab,
  streak,
  completedCount,
}) => {
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    if (isLoggingOut) return;
    setIsLoggingOut(true);
    try {
      await fetch("/api/logout", { method: "POST" });
    } catch {
      // ignore network errors; we redirect regardless to clear the session view
    } finally {
      window.location.href = "/login";
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-cream/80 backdrop-blur-xl border-b border-line z-40 px-6">
      <div className="max-w-7xl h-full mx-auto flex items-center justify-between">
        {/* Left: Logo */}
        <div 
          onClick={() => setTab("generator")} 
          className="flex items-center gap-2 cursor-pointer group"
          id="header-logo-container"
        >
          <div className="p-2 bg-pink-100 rounded-xl group-hover:scale-110 transition-transform duration-200">
            <Sparkles className="w-5 h-5 text-pink-500 animate-pulse" />
          </div>
          <span className="font-display text-2xl font-bold text-ink tracking-tight">
            Abstracta
          </span>
        </div>

        {/* Center: Cozy Nav Pill */}
        <nav className="bg-pink-100/70 p-1 rounded-full flex gap-1 shadow-inner border border-pink-200/40">
          <button
            id="nav-btn-generator"
            onClick={() => setTab("generator")}
            className={`px-5 py-1.5 rounded-full text-sm font-semibold flex items-center gap-1.5 transition-all duration-300 ${
              currentTab === "generator"
                ? "bg-pink-500 text-white shadow-sm"
                : "text-muted hover:text-pink-500 hover:bg-white/50"
            }`}
          >
            <PenTool className="w-4 h-4" />
            <span>Companion</span>
          </button>
          <button
            id="nav-btn-sketchbook"
            onClick={() => setTab("sketchbook")}
            className={`px-5 py-1.5 rounded-full text-sm font-semibold flex items-center gap-1.5 transition-all duration-300 ${
              currentTab === "sketchbook"
                ? "bg-pink-500 text-white shadow-sm"
                : "text-muted hover:text-pink-500 hover:bg-white/50"
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Sketchbook</span>
          </button>
        </nav>

        {/* Right: Stats Bar */}
        <div className="flex items-center gap-4">
          {/* Completed Sketches */}
            <div className="hidden md:flex items-center gap-1.5 px-3 py-1 bg-peach-100 border border-peach-200 rounded-full text-xs font-bold text-peach-400">
              <SlFlower size={14} className="text-peach-400" />
              <span>{completedCount} Drawings</span>
            </div>

          {/* Daily Streak */}
          <div className="flex items-center gap-1.5 px-3 py-1 bg-pink-50 border border-pink-100 rounded-full text-xs font-bold text-pink-500">
            <Flame className="w-4 h-4 text-pink-500 fill-current animate-bounce-heart" style={{ animationDuration: "2s" }} />
            <span>{streak} Day Streak</span>
          </div>

          {/* Logout */}
          <button
            id="nav-btn-logout"
            onClick={handleLogout}
            disabled={isLoggingOut}
            aria-label="Log out"
            className="flex items-center justify-center w-9 h-9 rounded-full bg-pink-50 border border-pink-100 text-pink-500 hover:bg-pink-500 hover:text-white transition-colors duration-200 disabled:opacity-60"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
export default Header;
