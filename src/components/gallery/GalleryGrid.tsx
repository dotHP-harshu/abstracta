import React from "react";
import { SketchbookEntry } from "../../types";
import { WavyBorder, Heart as HeartDoodle, Sparkle } from "../decor/Doodles";
import { Trash2, Eye, Calendar, Clock, Star, Layers } from "lucide-react";

interface GalleryGridProps {
  entries: SketchbookEntry[];
  onDeleteEntry: (id: string) => void;
  onViewEntry: (entry: SketchbookEntry) => void;
}

export const GalleryGrid: React.FC<GalleryGridProps> = ({
  entries,
  onDeleteEntry,
  onViewEntry,
}) => {
  const formatDate = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in-up">
      {entries.map((entry) => (
        <div
          key={entry.id}
          className="bg-white rounded-[28px] border border-line overflow-hidden shadow-soft flex flex-col hover-lift group"
        >
          {/* Top: Picture card block */}
          <div className="relative aspect-video w-full bg-pink-50 border-b border-line p-2 overflow-hidden">
            {/* Wavy border decoration */}
            <WavyBorder className="text-pink-200/50" />

            {/* Toggle-view badge if user uploaded an image */}
            {entry.user_image_url && (
              <span className="absolute top-3 left-3 bg-pink-500 text-white text-[10px] uppercase font-bold px-2 py-1 rounded-full z-20 flex items-center gap-1">
                <Layers className="w-3 h-3" />
                <span>Physical sketch</span>
              </span>
            )}

            {/* Image display */}
            <div className="w-full h-full rounded-2xl overflow-hidden flex items-center justify-center bg-cream/50 cursor-pointer" onClick={() => onViewEntry(entry)}>
              {entry.user_image_url ? (
                <img
                  src={entry.user_image_url}
                  alt={entry.exercise.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
              ) : entry.exercise.image_url ? (
                <img
                  src={entry.exercise.image_url}
                  alt={entry.exercise.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain mix-blend-multiply py-2 transform group-hover:scale-105 transition-transform duration-500"
                />
              ) : (
                <div className="flex flex-col items-center justify-center gap-1.5 text-muted text-xs">
                  <Sparkle size={20} className="text-pink-300" />
                  <span>No reference image</span>
                </div>
              )}
            </div>

            {/* Quick Actions overlay */}
            <div className="absolute inset-0 bg-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3 z-10">
              <button
                id={`view-entry-${entry.id}`}
                onClick={() => onViewEntry(entry)}
                aria-label="View sketch details"
                className="p-3 bg-white hover:bg-pink-500 hover:text-white rounded-full shadow-md text-ink hover:scale-110 active:scale-95 transition-all cursor-pointer"
              >
                <Eye className="w-4 h-4" />
              </button>
              <button
                id={`delete-entry-${entry.id}`}
                onClick={() => onDeleteEntry(entry.id)}
                aria-label="Delete entry"
                className="p-3 bg-white hover:bg-coral-500 hover:text-red-500 rounded-full shadow-md text-ink hover:scale-110 active:scale-95 transition-all cursor-pointer"
              >
                <Trash2 className="w-4 h-4 text-coral-500 hover:text-red-500" />
              </button>
            </div>
          </div>

          {/* Bottom: Information block */}
          <div className="p-5 flex flex-col gap-3 flex-1 justify-between">
            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs font-bold text-pink-500 bg-pink-50 px-2.5 py-0.5 rounded-full">
                  {entry.exercise.difficulty}
                </span>
                <span className="text-xs text-muted flex items-center gap-1 font-semibold">
                  <Calendar className="w-3.5 h-3.5" />
                  {formatDate(entry.completed_at)}
                </span>
              </div>

              <h4 className="font-display text-lg font-bold text-ink leading-snug hover:text-pink-500 cursor-pointer" onClick={() => onViewEntry(entry)}>
                {entry.exercise.title}
              </h4>

              {/* Reflection Snippet */}
              {entry.notes ? (
                <p className="text-xs text-muted/90 italic leading-relaxed mt-2 line-clamp-2">
                  &ldquo;{entry.notes}&rdquo;
                </p>
              ) : (
                <p className="text-xs text-muted/50 italic leading-relaxed mt-2">
                  No reflection written for this session.
                </p>
              )}
            </div>

            {/* Session Stats footer */}
            <div className="flex justify-between items-center border-t border-line/50 pt-3 mt-1">
              <span className="text-[11px] font-bold text-muted flex items-center gap-1">
                <Clock className="w-3 h-3 text-peach-400" />
                {entry.duration_spent || 15} min spent
              </span>

              {/* Rating hearts */}
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className={`w-3.5 h-3.5 ${
                      idx < (entry.rating || 5)
                        ? "text-pink-500 fill-current"
                        : "text-pink-100"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
export default GalleryGrid;
