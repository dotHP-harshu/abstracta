import React from "react";
import { Heart } from "lucide-react";
import { Bunny } from "../decor/Doodles";

export const Footer: React.FC = () => {
  return (
    <footer className="relative bg-pink-100/40 border-t border-line py-8 px-6 mt-20 z-10">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Left side: branding & cute mascot */}
        <div className="flex items-center gap-3">
          <div className="animate-floaty">
            <Bunny size={44} className="text-pink-400" />
          </div>
          <div className="text-center sm:text-left">
            <h3 className="font-display text-lg font-bold text-ink">Abstracta</h3>
            <p className="text-xs text-muted flex items-center justify-center sm:justify-start gap-1 mt-0.5">
              Made with <Heart className="w-3.5 h-3.5 text-pink-500 fill-current" /> for a relaxing offline drawing habit.
            </p>
          </div>
        </div>

        {/* Right side: friendly reminder & copyright */}
        <div className="text-center sm:text-right text-xs text-muted max-w-xs leading-relaxed">
           <p className="flex items-center gap-1.5">
             Put your screen aside, grab a black fineliner, and let your hand follow the rhythmic waves.
           </p>
           <p className="mt-2 text-[10px] uppercase tracking-wider text-muted/60">
             &copy; {new Date().getFullYear()} Abstracta. Keep breathing.
           </p>
           <p className="mt-1 text-[10px] uppercase tracking-wider text-muted/40">
             Icons: Streamline Core Duo Free &middot; CC BY 4.0 &middot;{" "}
             <a href="https://streamlinehq.com" target="_blank" rel="noreferrer" className="underline">
               streamlinehq.com
             </a>
           </p>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
