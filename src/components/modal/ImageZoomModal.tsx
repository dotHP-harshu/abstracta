import React, { useEffect, useRef, useState } from "react";
import { X, ZoomIn } from "lucide-react";

interface ImageZoomModalProps {
  imageUrl: string;
  alt: string;
  onClose: () => void;
}

export const ImageZoomModal: React.FC<ImageZoomModalProps> = ({
  imageUrl,
  alt,
  onClose,
}) => {
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const dragStart = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  const toggleZoom = () => {
    if (scale > 1) {
      setScale(1);
      setPosition({ x: 0, y: 0 });
    } else {
      setScale(2);
    }
  };

  const onPointerDown = (e: React.PointerEvent) => {
    if (scale > 1) {
      setDragging(true);
      dragStart.current = { x: e.clientX - position.x, y: e.clientY - position.y };
    }
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (dragging && dragStart.current) {
      setPosition({
        x: e.clientX - dragStart.current.x,
        y: e.clientY - dragStart.current.y,
      });
    }
  };

  const onPointerUp = () => {
    setDragging(false);
    dragStart.current = null;
  };

  return (
    <div className="fixed inset-0 bg-pink-900/30 backdrop-blur-md z-50 flex items-center justify-center p-4 md:p-8 select-none animate-pop-in">
      {/* Click outside to close */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Close button */}
      <button
        onClick={onClose}
        aria-label="Close zoomed image"
        className="absolute top-4 right-4 p-2.5 rounded-full bg-white/90 hover:bg-pink-500 hover:text-white border border-line shadow-soft transition-all cursor-pointer z-20"
      >
        <X className="w-5 h-5" />
      </button>

      {/* Zoom toggle hint */}
      <button
        onClick={toggleZoom}
        className="absolute top-4 left-4 p-2.5 rounded-full bg-white/90 hover:bg-pink-500 hover:text-white border border-line shadow-soft transition-all cursor-pointer z-20 flex items-center gap-1.5 text-xs font-bold text-ink"
      >
        <ZoomIn className="w-4 h-4" />
        <span>{scale > 1 ? "Reset" : "Zoom"}</span>
      </button>

      {/* Image frame */}
      <div
        className="relative w-full max-w-4xl max-h-[88vh] bg-white rounded-[28px] overflow-hidden shadow-soft-lg border-2 border-pink-200 z-10 flex items-center justify-center cursor-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={imageUrl}
          alt={alt}
          referrerPolicy="no-referrer"
          draggable={false}
          onClick={toggleZoom}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerLeave={onPointerUp}
          className="max-w-full max-h-[85vh] object-contain touch-none transition-transform duration-200 ease-out"
          style={{
            transform: `scale(${scale}) translate(${position.x / scale}px, ${position.y / scale}px)`,
            cursor: scale > 1 ? (dragging ? "grabbing" : "grab") : "zoom-in",
          }}
        />
      </div>
    </div>
  );
};

export default ImageZoomModal;
