import React from "react";

interface DoodleProps extends React.SVGProps<SVGSVGElement> {
  className?: string;
  size?: number;
}

export const Sparkle: React.FC<DoodleProps> = ({ size = 24, className = "text-pink-400", ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`animate-pulse ${className}`}
    {...props}
  >
    <path d="M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" />
  </svg>
);

export const Heart: React.FC<DoodleProps> = ({ size = 24, className = "text-pink-500", ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
  </svg>
);

export const Star: React.FC<DoodleProps> = ({ size = 24, className = "text-peach-400", ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    <path d="m12 3-1.912 5.886H3.875l4.981 3.62L6.944 18.39 12 14.77l5.056 3.62-1.912-5.885 4.981-3.62h-6.213L12 3z" />
  </svg>
);

export const Bow: React.FC<DoodleProps> = ({ size = 24, className = "text-pink-300", ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 32 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    <path d="M16 12c-2-2-6-3-8-1-2 2-2 6 0 7 2.5 1.25 6-2 8-6m0 0c2-2 6-3 8-1 2 2 2 6 0 7-2.5 1.25-6-2-8-6M16 12v10m-3-6c-1 3-2 6-4 8M19 16c1 3 2 6 4 8" />
    <circle cx="16" cy="12" r="3" fill="currentColor" />
  </svg>
);

export const Flower: React.FC<DoodleProps> = ({ size = 24, className = "text-pink-400", ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    <path d="M12 12m-3 0a3 3 0 1 0 6 0 3 3 0 1 0 -6 0" fill="currentColor" />
    <path d="M12 9c-1-3-4-3-5-1-1 2 1 4 5 1m0 0c1-3 4-3 5-1 1 2-1 4-5 1m0 0c-3 1-3 4-1 5 2 1 4-1 1-5m0 0c3 1 3 4 1 5-2 1-4-1-1-5" />
    <path d="M12 12v9" strokeWidth="1.5" />
  </svg>
);

export const Coffee: React.FC<DoodleProps> = ({ size = 80, className = "text-lavender-400", ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 120 120"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    {/* Steam */}
    <path d="M45 25c0-5 5-5 5-10m15 10c0-5 5-5 5-10m15 10c0-5 5-5 5-10" strokeWidth="2.5" />
    {/* Cup Body */}
    <path d="M30 40h60v40c0 15-10 25-25 25H55C40 105 30 95 30 80V40Z" fill="white" />
    {/* Handle */}
    <path d="M90 50c10 0 15 5 15 12.5s-5 12.5-15 12.5" />
    {/* Saucer */}
    <path d="M20 112h80" strokeWidth="4" />
    {/* Smile */}
    <path d="M52 65c0 3 2 5 5 5s5-2 5-5" strokeWidth="2.5" />
    <circle cx="48" cy="58" r="3" fill="currentColor" />
    <circle cx="68" cy="58" r="3" fill="currentColor" />
  </svg>
);

export const Notebook: React.FC<DoodleProps> = ({ size = 80, className = "text-pink-300", ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 120 120"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    {/* Binder covers */}
    <rect x="35" y="20" width="60" height="80" rx="6" fill="white" />
    <line x1="50" y1="20" x2="50" y2="100" strokeWidth="2" strokeDasharray="3 3" />
    {/* Rings */}
    <path d="M25 35c5 0 10 2 10 5s-5 5-10 5" />
    <path d="M25 55c5 0 10 2 10 5s-5 5-10 5" />
    <path d="M25 75c5 0 10 2 10 5s-5 5-10 5" />
    {/* Pencil */}
    <path d="M95 35l10 50-5 15-5-15Z" fill="white" />
    {/* Doodles on notebook */}
    <path d="M58 45c3-3 8-3 10 0" strokeWidth="2" />
    <path d="M74 65a4 4 0 1 1-4-4" strokeWidth="2" />
  </svg>
);

export const Bunny: React.FC<DoodleProps> = ({ size = 80, className = "text-pink-400", ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 120 120"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    {/* Ears */}
    <path d="M45 50C40 30 42 10 48 10c5 0 8 15 8 40" fill="white" />
    <path d="M65 50C70 30 68 10 62 10c-5 0-8 15-8 40" fill="white" />
    {/* Head */}
    <circle cx="55" cy="75" r="30" fill="white" />
    {/* Eyes */}
    <circle cx="45" cy="70" r="3" fill="currentColor" />
    <circle cx="65" cy="70" r="3" fill="currentColor" />
    {/* Nose and mouth */}
    <path d="M55 77l-2 2h4Z" fill="currentColor" />
    <path d="M53 82c1 1 2 1 2 0s1-1 2 0" />
    {/* Rosy cheeks */}
    <circle cx="38" cy="76" r="4" fill="#FFB3D1" stroke="none" />
    <circle cx="72" cy="76" r="4" fill="#FFB3D1" stroke="none" />
  </svg>
);

export const SleepyCat: React.FC<DoodleProps> = ({ size = 100, className = "text-peach-400", ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 120 120"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    {/* Body curl */}
    <path d="M20 80c0-25 20-45 45-45s45 20 45 45H20Z" fill="white" />
    {/* Head */}
    <circle cx="85" cy="75" r="20" fill="white" />
    {/* Ears */}
    <path d="M72 61l4-15 10 10" fill="white" />
    <path d="M98 61l-4-15-10 10" fill="white" />
    {/* Sleepy eyes */}
    <path d="M73 75c1 2 3 2 4 0" strokeWidth="2.5" />
    <path d="M93 75c1 2 3 2 4 0" strokeWidth="2.5" />
    {/* Tail */}
    <path d="M20 80c-5 0-10-5-10-10s5-15 15-15" strokeWidth="2.5" />
    {/* Zzz */}
    <path d="M95 30h10l-10 10h10" strokeWidth="2" className="animate-pulse" />
    <path d="M105 15h6l-6 6h6" strokeWidth="1.5" className="animate-pulse" style={{ animationDelay: "0.5s" }} />
  </svg>
);

export const Teddy: React.FC<DoodleProps> = ({ size = 100, className = "text-lavender-400", ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 120 120"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    {/* Ears */}
    <circle cx="40" cy="40" r="12" fill="white" />
    <circle cx="80" cy="40" r="12" fill="white" />
    {/* Head */}
    <circle cx="60" cy="65" r="32" fill="white" />
    {/* Snout */}
    <ellipse cx="60" cy="74" rx="12" ry="8" fill="#F8F6F2" />
    {/* Nose */}
    <path d="M57 70h6l-3 4Z" fill="currentColor" />
    {/* Smile */}
    <path d="M57 78c1 1 3 1 3 0s2-1 3 0" />
    {/* Eyes */}
    <circle cx="48" cy="60" r="3.5" fill="currentColor" />
    <circle cx="72" cy="60" r="3.5" fill="currentColor" />
  </svg>
);

// WavyBorder - scalable SVG wavy border overlay
export const WavyBorder: React.FC<{ className?: string }> = ({ className = "text-pink-300" }) => (
  <svg
    className={`absolute inset-0 w-full h-full pointer-events-none z-10 ${className}`}
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    preserveAspectRatio="none"
    viewBox="0 0 100 100"
  >
    {/* Wavy path along the bounding box */}
    <path
      d="M 5 5 
         Q 25 2, 50 5 
         T 95 5 
         Q 98 25, 95 50 
         T 95 95 
         Q 75 98, 50 95 
         T 5 95 
         Q 2 75, 5 50 
         T 5 5 Z"
      vectorEffect="non-scaling-stroke"
    />
  </svg>
);
