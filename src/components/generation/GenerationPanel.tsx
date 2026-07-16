import React from "react";
import { DrawingPreferences } from "../../types";
import { STYLE_PRESETS, DIFFICULTY_PRESETS, TIME_PRESETS, MOOD_PRESETS } from "../../lib/constants";
import { Notebook, Flower, Star } from "../decor/Doodles";
import { Sparkles, SlidersHorizontal, Heart, PenTool } from "lucide-react";
import { SlLeaf, SlTrending, SlClock, SlRainbow } from "../../components/icons/StreamlineIcons";

interface GenerationPanelProps {
  preferences: DrawingPreferences;
  onChangePreferences: (prefs: DrawingPreferences) => void;
  onGenerate: () => void;
  isGenerating: boolean;
}

export const GenerationPanel: React.FC<GenerationPanelProps> = ({
  preferences,
  onChangePreferences,
  onGenerate,
  isGenerating,
}) => {
  const handlePrefChange = (key: keyof DrawingPreferences, value: string) => {
    onChangePreferences({
      ...preferences,
      [key]: value,
    });
  };

  return (
    <div className="relative w-full max-w-xl mx-auto bg-white rounded-[32px] p-6 md:p-8 shadow-soft border border-line overflow-hidden">
      {/* Absolute Decorative Floating Doodles */}
      <div className="absolute top-4 left-4 opacity-10 animate-floaty pointer-events-none" style={{ animationDelay: "0.5s" }}>
        <Notebook size={70} />
      </div>
      <div className="absolute -bottom-2 -right-2 opacity-20 animate-floaty pointer-events-none" style={{ animationDelay: "1.2s" }}>
        <Flower size={80} />
      </div>
      <div className="absolute top-12 right-6 opacity-30 animate-floaty pointer-events-none" style={{ animationDelay: "0.8s" }}>
        <Star size={32} className="text-peach-400" />
      </div>

      <div className="relative z-10 flex flex-col gap-6">
        {/* Header inside Panel */}
        <div className="text-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-pink-100 rounded-full text-xs font-bold text-pink-500 mb-2">
            <Heart className="w-3.5 h-3.5 fill-current" />
            <span>Sketchbook Companion</span>
          </div>
          <h2 className="font-display text-2xl font-bold text-ink">
            Sketch a Drawing Exercise
          </h2>
          <p className="text-sm text-muted mt-1">
            Choose your mood, time, and style. The AI will invent a unique, calming pen pattern recipe for you.
          </p>
        </div>

        {/* Filters/Toggles */}
        <div className="flex flex-col gap-5 mt-2">
          {/* Style Category */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold uppercase tracking-wider text-muted flex items-center gap-1.5">
              <SlLeaf size={14} className="text-peach-400" /> Style Pattern
            </label>
            <div className="flex flex-wrap gap-2">
              {STYLE_PRESETS.map((preset) => (
                <button
                  key={preset.value}
                  type="button"
                  id={`style-preset-${preset.value}`}
                  onClick={() => handlePrefChange("style", preset.value)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    preferences.style === preset.value
                      ? "bg-pink-500 text-white shadow-soft"
                      : "bg-pink-100/40 text-ink hover:bg-pink-100/80 border border-transparent"
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* Difficulty Selection */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold uppercase tracking-wider text-muted flex items-center gap-1.5">
              <SlTrending size={14} className="text-peach-400" /> Difficulty
            </label>
            <div className="flex flex-wrap gap-2">
              {DIFFICULTY_PRESETS.map((preset) => (
                <button
                  key={preset.value}
                  type="button"
                  id={`diff-preset-${preset.value}`}
                  onClick={() => handlePrefChange("difficulty", preset.value as any)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    (preferences.difficulty === preset.value || (preferences.difficulty === "All" && preset.value === "All"))
                      ? "bg-pink-500 text-white shadow-soft"
                      : "bg-pink-100/40 text-ink hover:bg-pink-100/80 border border-transparent"
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Time Target */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold uppercase tracking-wider text-muted flex items-center gap-1.5">
                <SlClock size={14} className="text-peach-400" /> Drawing Time
              </label>
              <select
                id="select-time"
                value={preferences.time}
                onChange={(e) => handlePrefChange("time", e.target.value)}
                className="w-full bg-pink-100/40 border border-line rounded-2xl px-3 py-2.5 text-sm font-medium text-ink focus:outline-none focus:ring-4 focus:ring-pink-200 focus:bg-white transition-all appearance-none cursor-pointer"
              >
                {TIME_PRESETS.map((preset) => (
                  <option key={preset.value} value={preset.value}>
                    {preset.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Mood Category */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold uppercase tracking-wider text-muted flex items-center gap-1.5">
                <SlRainbow size={14} className="text-peach-400" /> Intended Mood
              </label>
              <select
                id="select-mood"
                value={preferences.mood}
                onChange={(e) => handlePrefChange("mood", e.target.value)}
                className="w-full bg-pink-100/40 border border-line rounded-2xl px-3 py-2.5 text-sm font-medium text-ink focus:outline-none focus:ring-4 focus:ring-pink-200 focus:bg-white transition-all appearance-none cursor-pointer"
              >
                {MOOD_PRESETS.map((preset) => (
                  <option key={preset.value} value={preset.value}>
                    {preset.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Generate Button */}
        <button
          id="btn-generate-exercise"
          onClick={onGenerate}
          disabled={isGenerating}
          className="w-full mt-2 py-4 px-6 bg-pink-500 text-white font-bold rounded-2xl flex items-center justify-center gap-2 shadow-soft hover:bg-pink-600 active:scale-[0.98] transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed text-base"
        >
          <Sparkles className="w-5 h-5 animate-pulse" />
          <span>{isGenerating ? "Whispering up your references..." : "Generate Cozy Exercise"}</span>
        </button>
      </div>
    </div>
  );
};
export default GenerationPanel;
