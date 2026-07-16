import React, { useState, useEffect } from "react";
import { LOADING_TIPS } from "../../lib/constants";
import { Coffee, Heart } from "../decor/Doodles";

interface GeneratingOverlayProps {
  progress: number; // e.g. 0 to 100
}

export const GeneratingOverlay: React.FC<GeneratingOverlayProps> = ({ progress }) => {
  const [tipIndex, setTipIndex] = useState(0);

  // Cycle through calming tips every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setTipIndex((prev) => (prev + 1) % LOADING_TIPS.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 bg-cream/90 backdrop-blur-md z-50 flex items-center justify-center p-6 select-none">
      <div className="w-full max-w-sm flex flex-col items-center text-center gap-6 animate-pop-in">
        {/* Coffee Doodle Float */}
        <div className="relative">
          <div className="animate-floaty">
            <Coffee size={100} className="text-lavender-400" />
          </div>
          {/* Small hearts floating up */}
          <div className="absolute -top-3 -right-2 animate-bounce-heart" style={{ animationDelay: "0.2s" }}>
            <Heart size={16} className="text-pink-400" />
          </div>
          <div className="absolute -top-1 -left-4 animate-bounce-heart" style={{ animationDelay: "0.6s" }}>
            <Heart size={14} className="text-pink-300" />
          </div>
        </div>

        {/* Bouncing Hearts loading dots */}
        <div className="flex gap-1.5 justify-center mt-2">
          <div className="w-3.5 h-3.5 bg-pink-500 rounded-full animate-bounce-heart" style={{ animationDelay: "0.1s" }} />
          <div className="w-3.5 h-3.5 bg-pink-400 rounded-full animate-bounce-heart" style={{ animationDelay: "0.3s" }} />
          <div className="w-3.5 h-3.5 bg-peach-400 rounded-full animate-bounce-heart" style={{ animationDelay: "0.5s" }} />
        </div>

        {/* Text Details */}
        <div className="flex flex-col gap-1.5 mt-2">
          <h3 className="font-display text-2xl font-bold text-ink tracking-tight">
            Whispering up your references
          </h3>
          <p className="text-sm text-muted">
            Our creative AI companion is inventing a original, calming pattern for you...
          </p>
        </div>

        {/* Progress Bar */}
        <div className="w-full flex flex-col gap-1.5 mt-2">
          <div className="w-full h-2 bg-pink-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-linear-to-r from-pink-500 via-peach-400 to-lavender-400 transition-all duration-500 ease-out rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="text-xs font-mono text-muted/80 self-end">
            {progress}% completed
          </span>
        </div>

        {/* Rotating Cozy Tips Container */}
        <div className="w-full bg-white/60 border border-line/50 rounded-2xl p-4 min-h-[90px] flex items-center justify-center shadow-sm">
          <p className="text-sm text-muted italic leading-relaxed animate-fade-in-up" key={tipIndex}>
            &ldquo;{LOADING_TIPS[tipIndex]}&rdquo;
          </p>
        </div>
      </div>
    </div>
  );
};
export default GeneratingOverlay;
