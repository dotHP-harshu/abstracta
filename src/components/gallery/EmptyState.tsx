import React from "react";
import { SleepyCat } from "../decor/Doodles";
import { PenTool } from "lucide-react";

interface EmptyStateProps {
  onGoToGenerator: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ onGoToGenerator }) => {
  return (
    <div className="w-full max-w-md mx-auto text-center py-12 px-6 flex flex-col items-center gap-6 animate-fade-in-up">
      {/* Sleepy Cat Float */}
      <div className="relative">
        <div className="animate-floaty">
          <SleepyCat size={120} className="text-peach-400" />
        </div>
      </div>

      {/* Description */}
      <div className="flex flex-col gap-2">
        <h3 className="font-display text-2xl font-bold text-ink">
          Your sketchbook is pristine
        </h3>
        <p className="text-sm text-muted max-w-sm mx-auto leading-relaxed">
          No entries logged yet! Grab your black fineliner, generate a cozy drawing recipe, and start your mindfulness sketch. Your mindful creations will live here.
        </p>
      </div>

      {/* Active button to generator */}
      <button
        id="btn-empty-start"
        onClick={onGoToGenerator}
        className="px-6 py-3 bg-pink-500 text-white font-bold rounded-2xl flex items-center gap-2 shadow-soft hover:bg-pink-600 active:scale-[0.98] transition-all cursor-pointer text-sm"
      >
        <PenTool className="w-4 h-4" />
        <span>Create First Sketch recipe</span>
      </button>
    </div>
  );
};
export default EmptyState;
