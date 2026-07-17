"use client";

import React, { useState, useEffect } from "react";
import {
  DrawingPreferences,
  DrawingExercise,
  SketchbookEntry,
  UserStats,
} from "@/src/types";
import { DEFAULT_PREFERENCES, IMAGE_GEN_ENABLED } from "@/src/lib/constants";
import { Header } from "@/src/components/layout/Header";
import { Footer } from "@/src/components/layout/Footer";
import { GenerationPanel } from "@/src/components/generation/GenerationPanel";
import { GeneratingOverlay } from "@/src/components/loading/GeneratingOverlay";
import { ActiveExercise } from "@/src/components/home/ActiveExercise";
import { EmptyState } from "@/src/components/gallery/EmptyState";
import { FilterBar } from "@/src/components/gallery/FilterBar";
import { GalleryGrid } from "@/src/components/gallery/GalleryGrid";
import { ImagePreviewModal } from "@/src/components/modal/ImagePreviewModal";
import { Heart, Sparkle } from "@/src/components/decor/Doodles";
import { PenTool, CheckCircle, Trash2, X } from "lucide-react";
import { SlFlower, SlBook } from "@/src/components/icons/StreamlineIcons";

const CACHE_KEY = "abstracta_entries_cache";

// Hydrate cached entries (fast paint) before the server confirms.
const loadCachedEntries = (): SketchbookEntry[] => {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    return raw ? (JSON.parse(raw) as SketchbookEntry[]) : [];
  } catch {
    return [];
  }
};

export default function App() {
  const [activeTab, setActiveTab] = useState<"generator" | "sketchbook">(
    "generator",
  );
  const [preferences, setPreferences] =
    useState<DrawingPreferences>(DEFAULT_PREFERENCES);
  const [activeExercise, setActiveExercise] = useState<DrawingExercise | null>(
    null,
  );
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [generationError, setGenerationError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  // Sketchbook state
  const [entries, setEntries] = useState<SketchbookEntry[]>([]);
  const [selectedEntry, setSelectedEntry] = useState<SketchbookEntry | null>(
    null,
  );

  // Filters state
  const [searchQuery, setSearchQuery] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState("All");
  const [sortBy, setSortBy] = useState<"newest" | "oldest" | "rating">(
    "newest",
  );

  // User Stats state
  const [stats, setStats] = useState<UserStats>({
    completed_count: 0,
    total_minutes: 0,
    streak: 0,
  });

  // Toast Notification state
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error" | "info";
  } | null>(null);

  // 1. Initial Load — browser cache first, then server (source of truth)
  useEffect(() => {
    let cancelled = false;

    // Fast paint from cache so the gallery isn't empty on reload.
    const cached = loadCachedEntries();
    if (cached.length) setEntries(cached);

    const bootstrap = async () => {
      try {
        const res = await fetch("/api/entries");
        if (res.ok) {
          const data = await res.json();
          const serverEntries: SketchbookEntry[] = data.entries ?? [];
          if (!cancelled) setEntries(serverEntries);
          localStorage.setItem(CACHE_KEY, JSON.stringify(serverEntries));
          return;
        }
      } catch (e) {
        console.error("Failed to load entries from server", e);
      }
      // On failure, keep whatever we have (cache or nothing).
    };

    bootstrap();

    // One-time migration: push any legacy localStorage entries to the server.
    (async () => {
      const legacy = localStorage.getItem("abstracta_entries");
      if (legacy) {
        try {
          const legacyEntries: SketchbookEntry[] = JSON.parse(legacy);
          if (Array.isArray(legacyEntries) && legacyEntries.length) {
            for (const entry of legacyEntries) {
              await fetch("/api/entries", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  exercise: entry.exercise,
                  user_image_url: entry.user_image_url,
                  notes: entry.notes,
                  rating: entry.rating,
                  duration_spent: entry.duration_spent,
                }),
              });
            }
            // Re-fetch so migrated rows replace the originals.
            try {
              const res = await fetch("/api/entries");
              if (res.ok) {
                const data = await res.json();
                const serverEntries: SketchbookEntry[] = data.entries ?? [];
                if (!cancelled) setEntries(serverEntries);
                localStorage.setItem(CACHE_KEY, JSON.stringify(serverEntries));
              }
            } catch {
              // ignore
            }
          }
        } catch (e) {
          console.error("Legacy migration failed", e);
        }
        localStorage.removeItem("abstracta_entries");
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  // Show a toast message helper
  const showToast = (
    message: string,
    type: "success" | "error" | "info" = "success",
  ) => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  // 2. Generation logic
  const handleGenerate = async () => {
    setIsGenerating(true);
    setProgress(10);
    setActiveExercise(null);
    setGenerationError(null);

    // Progress bar mock increments during the lifecycle
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 90) {
          clearInterval(progressInterval);
          return 90;
        }
        return prev + Math.floor(Math.random() * 8) + 2;
      });
    }, 400);

    try {
      // Step 1: Prompt Generation
      setProgress(25);
      const queryParams = new URLSearchParams({
        difficulty: preferences.difficulty,
        style: preferences.style,
        time: preferences.time,
        mood: preferences.mood,
      });

      const promptResponse = await fetch(
        `/api/prompt-gen?${queryParams.toString()}`,
      );
      if (!promptResponse.ok) {
        let message = "Could not generate the drawing prompt.";
        try {
          const errData = await promptResponse.json();
          if (errData?.error) message = errData.error;
        } catch {
          // ignore parse failure, keep default message
        }
        throw new Error(message);
      }

      const exerciseData = await promptResponse.json();
      setProgress(60);

      let finalImageUrl = "";
      let imageError = "";
      // When auto image generation is disabled, skip the API call entirely and
      // let the user generate a reference image on an external platform.
      if (!IMAGE_GEN_ENABLED) {
        imageError =
          "Auto image generation is currently turned off — generate your reference image on a platform below.";
      } else {
        // Try to auto-generate a reference image; if it fails, we fall back
        // to letting the user generate one via an external platform.
        try {
          const imageResponse = await fetch("/api/image-gen", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              image_prompt: exerciseData.image_prompt,
              negative_prompt: exerciseData.negative_prompt,
              style: preferences.style,
              difficulty: preferences.difficulty,
            }),
          });

          if (imageResponse.ok) {
            const imageData = await imageResponse.json();
            finalImageUrl = imageData.image_url;
          } else {
            let message = "Automatic image generation failed.";
            try {
              const errData = await imageResponse.json();
              if (errData?.error) message = errData.error;
            } catch {
              // ignore parse failure, keep default message
            }
            imageError = message;
          }
        } catch (imgError) {
          imageError =
            imgError instanceof Error
              ? imgError.message
              : "Automatic image generation failed.";
        }
      }

      clearInterval(progressInterval);
      setProgress(100);

      // Complete compiled drawing exercise
      const finalExercise: DrawingExercise = {
        id: Math.random().toString(36).substring(2, 9),
        title: exerciseData.title,
        difficulty: exerciseData.difficulty,
        estimated_time: exerciseData.estimated_time,
        drawing_rule: exerciseData.drawing_rule,
        steps: exerciseData.steps,
        image_prompt: exerciseData.image_prompt,
        negative_prompt: exerciseData.negative_prompt,
        image_url: finalImageUrl,
        image_error: imageError || undefined,
      };

      // Slight timeout for transition delight
      setTimeout(() => {
        setActiveExercise(finalExercise);
        setIsGenerating(false);
        if (imageError) {
          showToast(
            "Recipe ready! Generate the reference image externally.",
            "info",
          );
        } else {
          showToast("Cozy pattern recipe sketch completed!");
        }
      }, 600);
    } catch (error) {
      clearInterval(progressInterval);
      setIsGenerating(false);

      const message =
        error instanceof Error
          ? error.message
          : "Something went wrong while generating your exercise.";
      setGenerationError(message);
      showToast(message, "error");
      console.error("Generation error:", error);
    }
  };

  // Set an externally-generated image onto the active exercise
  const handleSetExerciseImage = (imageUrl: string) => {
    setActiveExercise((prev) =>
      prev ? { ...prev, image_url: imageUrl, image_error: undefined } : prev,
    );
    showToast("Reference image added!");
  };

  // 3. Save entry to Sketchbook (server-backed via /api/entries)
  const handleSaveToSketchbook = async (
    entryDetails: Omit<SketchbookEntry, "id" | "completed_at">,
  ) => {
    setIsSaving(true);
    // Optimistic local insert while we wait for the server.
    const tempId = Math.random().toString(36).substring(2, 11);
    const optimisticEntry: SketchbookEntry = {
      id: tempId,
      exercise: entryDetails.exercise,
      user_image_url: entryDetails.user_image_url,
      notes: entryDetails.notes,
      rating: entryDetails.rating,
      completed_at: new Date().toISOString(),
      duration_spent: entryDetails.duration_spent,
    };

    setEntries((prev) => [optimisticEntry, ...prev]);

    try {
      const res = await fetch("/api/entries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          exercise: entryDetails.exercise,
          user_image_url: entryDetails.user_image_url,
          notes: entryDetails.notes,
          rating: entryDetails.rating,
          duration_spent: entryDetails.duration_spent,
        }),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || "Could not save to the server.");
      }

      const data = await res.json();
      const saved: SketchbookEntry = data.entry;

      // Replace the optimistic entry with the server-confirmed one.
      setEntries((prev) =>
        prev.map((e) => (e.id === tempId ? saved : e)),
      );
      localStorage.setItem(
        CACHE_KEY,
        JSON.stringify(
          (() => {
            const cur = loadCachedEntries();
            const idx = cur.findIndex((e) => e.id === tempId);
            if (idx >= 0) cur[idx] = saved;
            else cur.unshift(saved);
            return cur;
          })(),
        ),
      );
    } catch (e) {
      console.error("Save failed", e);
      showToast(
        e instanceof Error ? e.message : "Could not save your drawing.",
        "error",
      );
      // Roll back the optimistic insert.
      setEntries((prev) => prev.filter((e) => e.id !== tempId));
      setIsSaving(false);
      return;
    }

    setIsSaving(false);

    // Calculate new streak
    const todayStr = new Date().toISOString().split("T")[0];
    let newStreak = stats.streak;

    if (!stats.last_activity_date) {
      newStreak = 1;
    } else {
      const lastDate = new Date(stats.last_activity_date);
      const todayDate = new Date(todayStr);
      const diffTime = Math.abs(todayDate.getTime() - lastDate.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays === 1) {
        newStreak += 1;
      } else if (diffDays > 1) {
        newStreak = 1; // reset streak if gap
      }
    }

    const updatedStats: UserStats = {
      completed_count: stats.completed_count + 1,
      total_minutes: stats.total_minutes + (entryDetails.duration_spent || 15),
      streak: newStreak || 1,
      last_activity_date: todayStr,
    };

    setStats(updatedStats);

    setActiveExercise(null);
    setActiveTab("sketchbook");
    showToast("Drawing logged! Your sketch has been saved to the cloud.");
  };

  // 4. Delete Entry from Sketchbook
  const handleDeleteEntry = async (id: string) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to remove this drawing from your sketchbook?",
    );
    if (!confirmDelete) return;

    // Optimistic remove.
    const previous = entries;
    const updatedEntries = entries.filter((entry) => entry.id !== id);
    setEntries(updatedEntries);

    try {
      const res = await fetch(`/api/entries/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Delete failed");
    } catch (e) {
      console.error("Delete failed", e);
      showToast("Could not delete the sketch. Restoring it.", "error");
      setEntries(previous); // restore
      return;
    }

    localStorage.setItem(CACHE_KEY, JSON.stringify(updatedEntries));

    // Recalculate count
    const updatedStats: UserStats = {
      ...stats,
      completed_count: Math.max(0, stats.completed_count - 1),
    };
    setStats(updatedStats);

    showToast("Sketch deleted from your journal.", "info");
  };

  // 5. Filter & Sort logic for Sketchbook list
  const getFilteredEntries = () => {
    let result = [...entries];

    // Search query
    if (searchQuery.trim() !== "") {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (entry) =>
          entry.exercise.title.toLowerCase().includes(query) ||
          entry.notes?.toLowerCase().includes(query) ||
          entry.exercise.drawing_rule.toLowerCase().includes(query),
      );
    }

    // Difficulty filter
    if (difficultyFilter !== "All") {
      result = result.filter(
        (entry) => entry.exercise.difficulty === difficultyFilter,
      );
    }

    // Sorting
    if (sortBy === "newest") {
      result.sort(
        (a, b) =>
          new Date(b.completed_at).getTime() -
          new Date(a.completed_at).getTime(),
      );
    } else if (sortBy === "oldest") {
      result.sort(
        (a, b) =>
          new Date(a.completed_at).getTime() -
          new Date(b.completed_at).getTime(),
      );
    } else if (sortBy === "rating") {
      result.sort((a, b) => (b.rating || 5) - (a.rating || 5));
    }

    return result;
  };

  const filteredEntries = getFilteredEntries();

  return (
    <div className="relative min-h-screen bg-cream/50 flex flex-col pt-24 pb-8 font-sans transition-all">
      {/* Background warm textures */}
      <div className="grain-overlay" />
      <div className="doodle-bg" />

      {/* Header Layout */}
      <Header
        currentTab={activeTab}
        setTab={setActiveTab}
        streak={stats.streak}
        completedCount={stats.completed_count}
      />

      {/* Main Page Containers */}
      <main className="relative flex-1 z-10 max-w-5xl w-full mx-auto px-6">
        {activeTab === "generator" ? (
          /* Companion tab */
          <div className="flex flex-col gap-10">
            {/* Hero welcome header */}
            <div className="text-center max-w-2xl mx-auto flex flex-col items-center gap-3 mt-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-pink-100 rounded-full text-[10px] md:text-xs font-bold text-pink-500 uppercase tracking-wider animate-floaty">
                <SlFlower size={14} className="text-pink-500" />
                <span>Your cozy art sanctuary</span>
              </div>
              <h1 className="font-display text-4xl sm:text-5xl font-bold text-ink tracking-tight leading-[1.1] mt-1 text-pretty">
                Unwind with Mindful Pen Patterns
              </h1>
              <p className="text-sm md:text-base text-muted max-w-lg leading-relaxed text-pretty">
                Abstracta generates simple, repetitive drawing exercises. Grab a
                black fineliner, turn off notifications, and enjoy 15 minutes of
                pure analog flow.
              </p>
            </div>

            {/* Main Interactive Work Area */}
            {activeExercise ? (
              <ActiveExercise
                exercise={activeExercise}
                onRegenerate={handleGenerate}
                onSaveToSketchbook={handleSaveToSketchbook}
                onSetImage={handleSetExerciseImage}
                isSaving={isSaving}
                onDiscard={() => {
                  const confirmDiscard = window.confirm(
                    "Discard this drawing recipe?",
                  );
                  if (confirmDiscard) setActiveExercise(null);
                }}
              />
            ) : (
              <GenerationPanel
                preferences={preferences}
                onChangePreferences={setPreferences}
                onGenerate={handleGenerate}
                isGenerating={isGenerating}
                errorMessage={generationError}
                onClearError={() => setGenerationError(null)}
              />
            )}
          </div>
        ) : (
          /* Sketchbook tab */
          <div className="flex flex-col gap-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-line pb-4 mb-2">
              <div>
                <h1 className="font-display text-3xl font-bold text-ink flex items-center gap-2">
                  <SlBook size={28} className="text-pink-500" /> Your Sketchbook Journal
                </h1>
                <p className="text-sm text-muted mt-1">
                  Keep track of your peaceful moments, physical sketches, and
                  habit growth.
                </p>
              </div>

              {/* Mindful statistics summary */}
              <div className="flex gap-4 p-4 bg-white border border-line rounded-3xl shadow-sm text-xs font-bold text-ink">
                <div className="flex flex-col gap-0.5">
                  <span className="text-[10px] text-muted uppercase">
                    Sketches
                  </span>
                  <span className="text-pink-500 text-lg font-display">
                    {stats.completed_count}
                  </span>
                </div>
                <div className="w-px bg-line" />
                <div className="flex flex-col gap-0.5">
                  <span className="text-[10px] text-muted uppercase">
                    Duration
                  </span>
                  <span className="text-peach-400 text-lg font-display">
                    {stats.total_minutes}m
                  </span>
                </div>
                <div className="w-px bg-line" />
                <div className="flex flex-col gap-0.5">
                  <span className="text-[10px] text-muted uppercase">
                    Habit Streak
                  </span>
                  <span className="text-pink-500 text-lg font-display">
                    {stats.streak}d
                  </span>
                </div>
              </div>
            </div>

            {/* Filter toolbar */}
            {entries.length > 0 && (
              <FilterBar
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                difficultyFilter={difficultyFilter}
                setDifficultyFilter={setDifficultyFilter}
                sortBy={sortBy}
                setSortBy={setSortBy}
              />
            )}

            {/* Gallery Content list */}
            {entries.length === 0 ? (
              <EmptyState onGoToGenerator={() => setActiveTab("generator")} />
            ) : filteredEntries.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-3xl border border-line">
                <p className="text-sm text-muted font-medium">
                  No sketches found matching your search.
                </p>
              </div>
            ) : (
              <GalleryGrid
                entries={filteredEntries}
                onDeleteEntry={handleDeleteEntry}
                onViewEntry={setSelectedEntry}
              />
            )}
          </div>
        )}
      </main>

      {/* Footer Layout */}
      <Footer />

      {/* Floating Cozy Toast Notifications */}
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
              <X className="w-4 h-4" />
            ) : (
              <CheckCircle className="w-4 h-4" />
            )}
          </div>
          <span className="text-xs font-bold text-ink leading-relaxed">
            {toast.message}
          </span>
        </div>
      )}

      {/* 10-30 min loading overlay */}
      {isGenerating && <GeneratingOverlay progress={progress} />}

      {/* Details Image/Sketch Preview Modal */}
      {selectedEntry && (
        <ImagePreviewModal
          entry={selectedEntry}
          onClose={() => setSelectedEntry(null)}
        />
      )}
    </div>
  );
}
