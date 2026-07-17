"use client";

import React, { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Sparkles, PenTool, Loader2, AlertCircle, CheckCircle, Eye, EyeOff } from "lucide-react";
import { SlFlower } from "@/src/components/icons/StreamlineIcons";

export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get("next") || "/";

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  const showToast = (message: string, type: "success" | "error") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!username.trim() || !password) {
      setError("Please enter both your username and password.");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      if (res.ok) {
        showToast("Welcome back! Unwinding your sketchbook...", "success");
        // Let the cookie settle before navigating.
        setTimeout(() => router.replace(nextPath), 500);
        return;
      }

      const data = await res.json().catch(() => ({}));
      setError(
        data.error || "Could not sign you in. Please try again.",
      );
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center bg-cream/50 px-6 font-sans">
      <div className="grain-overlay" />
      <div className="doodle-bg" />

      <div className="relative z-10 w-full max-w-md animate-pop-in">
        {/* Branding */}
        <div className="flex flex-col items-center gap-3 mb-8 text-center">
          <div className="p-3 bg-pink-100 rounded-2xl animate-pulse">
            <Sparkles className="w-7 h-7 text-pink-500" />
          </div>
          <h1 className="font-display text-3xl font-bold text-ink tracking-tight">
            Abstracta
          </h1>
          <p className="text-sm text-muted max-w-xs leading-relaxed">
            Your cozy art sanctuary. Sign in to keep your mindful drawing habit
            going.
          </p>
        </div>

        {/* Login Card */}
        <form
          onSubmit={handleSubmit}
          className="bg-surface border border-line rounded-3xl shadow-soft-lg p-7 flex flex-col gap-5"
        >
          {/* Username */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="username"
              className="text-xs font-bold text-muted uppercase tracking-wider"
            >
              Username
            </label>
            <div className="relative">
              <SlFlower
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-pink-400"
              />
              <input
                id="username"
                name="username"
                type="text"
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="your-username"
                className="w-full pl-9 pr-3 py-2.5 bg-blush/40 border border-line rounded-2xl text-ink text-sm font-medium outline-none focus:border-pink-300 focus:bg-blush/60 transition-colors"
              />
            </div>
          </div>

          {/* Password */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="password"
              className="text-xs font-bold text-muted uppercase tracking-wider"
            >
              Password
            </label>
            <div className="relative">
              <PenTool
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-pink-400"
              />
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-9 pr-10 py-2.5 bg-blush/40 border border-line rounded-2xl text-ink text-sm font-medium outline-none focus:border-pink-300 focus:bg-blush/60 transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-pink-400 hover:text-pink-600 transition-colors"
                tabIndex={-1}
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="flex items-center gap-2 px-3 py-2 bg-red-50 border border-red-200 rounded-2xl text-xs font-semibold text-red-500">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-1 w-full py-3 rounded-2xl bg-pink-500 hover:bg-pink-600 text-white font-display font-bold text-sm shadow-sm transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Signing in...
              </>
            ) : (
              "Enter the Studio"
            )}
          </button>
        </form>

        <p className="text-center text-[11px] text-muted/70 mt-6 flex items-center justify-center gap-1.5">
          Made with
          <span className="text-pink-400">♥</span>
          for a relaxing offline drawing habit.
        </p>
      </div>

      {/* Toast */}
      {toast && (
        <div
          className={`fixed bottom-6 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur border-2 rounded-[24px] px-5 py-3 shadow-soft-lg flex items-center gap-3 z-50 animate-pop-in select-none ${
            toast.type === "error" ? "border-red-200" : "border-pink-100"
          }`}
        >
          <div
            className={`w-6 h-6 rounded-full flex items-center justify-center ${
              toast.type === "error"
                ? "bg-red-100 text-red-500"
                : "bg-pink-100 text-pink-500"
            }`}
          >
            {toast.type === "error" ? (
              <AlertCircle className="w-4 h-4" />
            ) : (
              <CheckCircle className="w-4 h-4" />
            )}
          </div>
          <span className="text-xs font-bold text-ink leading-relaxed">
            {toast.message}
          </span>
        </div>
      )}
    </div>
  );
}
