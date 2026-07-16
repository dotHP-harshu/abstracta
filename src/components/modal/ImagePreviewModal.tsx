import React, { useState } from "react";
import { SketchbookEntry } from "../../types";
import { WavyBorder } from "../decor/Doodles";
import { X, Calendar, Clock, Star, BookOpen, Layers, Sparkles, Check } from "lucide-react";

interface ImagePreviewModalProps {
  entry: SketchbookEntry;
  onClose: () => void;
}

export const ImagePreviewModal: React.FC<ImagePreviewModalProps> = ({
  entry,
  onClose,
}) => {
  const [activeImageTab, setActiveImageTab] = useState<"reference" | "physical">(
    entry.user_image_url ? "physical" : "reference"
  );

  const formatDate = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleDateString(undefined, {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <div className="fixed inset-0 bg-pink-900/20 backdrop-blur-md z-50 flex items-center justify-center p-4 md:p-6 select-none overflow-y-auto">
      {/* Click outside to close */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Main Container */}
      <div className="relative w-full max-w-3xl bg-white rounded-[32px] overflow-hidden shadow-soft-lg border-2 border-pink-200 z-10 flex flex-col md:flex-row max-h-[90vh] md:max-h-[85vh] animate-pop-in">
        
        {/* Close button */}
        <button
          id="btn-close-modal"
          onClick={onClose}
          aria-label="Close details"
          className="absolute top-4 right-4 p-2 rounded-full bg-white/80 hover:bg-pink-500 hover:text-white border border-line shadow-sm transition-all cursor-pointer z-20"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left: Image Viewer Column (tabs if user uploaded actual sketch) */}
        <div className="md:w-[45%] bg-pink-50/50 p-4 border-b md:border-b-0 md:border-r border-line flex flex-col gap-4">
          
          {/* Tabs for Reference vs Physical */}
          {entry.user_image_url ? (
            <div className="bg-pink-100/60 p-1 rounded-full flex gap-1 border border-pink-200/50">
              <button
                onClick={() => setActiveImageTab("physical")}
                className={`flex-1 py-1.5 rounded-full text-xs font-bold flex items-center justify-center gap-1 transition-all ${
                  activeImageTab === "physical"
                    ? "bg-pink-500 text-white shadow-sm"
                    : "text-muted hover:text-pink-500"
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>My Sketch</span>
              </button>
              <button
                onClick={() => setActiveImageTab("reference")}
                className={`flex-1 py-1.5 rounded-full text-xs font-bold flex items-center justify-center gap-1 transition-all ${
                  activeImageTab === "reference"
                    ? "bg-pink-500 text-white shadow-sm"
                    : "text-muted hover:text-pink-500"
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Reference</span>
              </button>
            </div>
          ) : (
            <div className="text-center py-1">
              <span className="text-xs font-bold uppercase tracking-wider text-pink-500">
                Pattern Reference
              </span>
            </div>
          )}

          {/* Actual Image Render */}
          <div className="relative aspect-square w-full bg-white rounded-2xl p-2 border border-line flex items-center justify-center overflow-hidden">
            <WavyBorder className="text-pink-100" />
            
            <div className="w-full h-full rounded-xl overflow-hidden bg-cream/40 flex items-center justify-center">
              {activeImageTab === "physical" && entry.user_image_url ? (
                <img
                  src={entry.user_image_url}
                  alt="Your physical drawing sketch"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : entry.exercise.image_url ? (
                <img
                  src={entry.exercise.image_url}
                  alt={entry.exercise.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain mix-blend-multiply p-2"
                />
              ) : (
                <span className="text-sm text-muted">No image reference available</span>
              )}
            </div>
          </div>

          {/* Drawing time detail */}
          <div className="bg-peach-100/50 p-3 rounded-2xl border border-peach-200/40 text-center">
            <span className="text-xs font-bold text-peach-400 flex items-center justify-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              Est. Drawing Time: {entry.exercise.estimated_time}
            </span>
          </div>
        </div>

        {/* Right: Text Details Column */}
        <div className="md:w-[55%] p-6 md:p-8 overflow-y-auto flex flex-col gap-5">
          <div>
            <span className="px-2.5 py-0.5 bg-pink-100 text-pink-500 text-xs font-bold rounded-full">
              {entry.exercise.difficulty}
            </span>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-ink tracking-tight mt-2 mb-1">
              {entry.exercise.title}
            </h2>
            <div className="flex items-center gap-1.5 text-xs text-muted font-semibold">
              <Calendar className="w-3.5 h-3.5 text-muted/80" />
              <span>Completed on {formatDate(entry.completed_at)}</span>
            </div>
          </div>

          {/* Golden Rule / Rule constraint */}
          <div className="bg-pink-50/50 border-l-4 border-pink-400 p-4 rounded-r-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-pink-500 block mb-0.5">
              The Golden Rule
            </span>
            <p className="text-sm text-ink leading-relaxed italic">
              &ldquo;{entry.exercise.drawing_rule}&rdquo;
            </p>
          </div>

          {/* User Reflection Notes */}
          <div className="flex flex-col gap-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-muted flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Your Reflection</span>
            </h4>
            <div className="bg-cream/40 border border-line p-4 rounded-2xl min-h-[80px]">
              {entry.notes ? (
                <p className="text-sm text-ink/90 leading-relaxed font-medium">
                  &ldquo;{entry.notes}&rdquo;
                </p>
              ) : (
                <p className="text-sm text-muted/60 italic">
                  No written reflections were saved for this drawing session.
                </p>
              )}
            </div>
          </div>

          {/* Checklist of steps completed */}
          <div className="flex flex-col gap-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-muted">
              Recipe steps followed
            </h4>
            <ul className="text-xs text-ink/80 flex flex-col gap-1.5">
              {entry.exercise.steps.map((step, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-pink-100 rounded-full flex items-center justify-center text-pink-500 shrink-0">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </div>
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Footer of details (Rating and close) */}
          <div className="flex justify-between items-center border-t border-line/50 pt-4 mt-auto">
            <div className="flex flex-col gap-0.5">
              <span className="text-[10px] uppercase font-bold tracking-wider text-muted">
                Mindfulness Rating
              </span>
              <div className="flex gap-0.5 mt-0.5">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className={`w-5 h-5 ${
                      idx < (entry.rating || 5)
                        ? "text-pink-500 fill-current"
                        : "text-pink-100"
                    }`}
                  />
                ))}
              </div>
            </div>

            <button
              id="btn-modal-done"
              onClick={onClose}
              className="px-5 py-2.5 bg-pink-500 text-white font-bold rounded-xl hover:bg-pink-600 transition-all cursor-pointer text-xs"
            >
              Done Viewing
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default ImagePreviewModal;
