import React, { useState } from "react";
import { DrawingExercise, SketchbookEntry } from "../../types";
import { WavyBorder, Sparkle, Heart as HeartDoodle } from "../decor/Doodles";
import { Clock, Check, Star, RefreshCw, Bookmark, Camera, CheckCircle, Copy, ExternalLink, Upload, Loader2, Maximize2 } from "lucide-react";
import { IMAGE_PLATFORMS } from "../../lib/constants";
import { ImageZoomModal } from "../modal/ImageZoomModal";
import { SlLightbulb, SlStar, SlPenTool, SlFlower, SlShuffle, SlPalette } from "../../components/icons/StreamlineIcons";

interface ActiveExerciseProps {
  exercise: DrawingExercise;
  onRegenerate: () => void;
  onSaveToSketchbook: (entry: Omit<SketchbookEntry, "id" | "completed_at"> & { user_image?: string }) => void;
  onSetImage: (imageUrl: string) => void;
  onDiscard: () => void;
  isSaving?: boolean;
}

export const ActiveExercise: React.FC<ActiveExerciseProps> = ({
  exercise,
  onRegenerate,
  onSaveToSketchbook,
  onSetImage,
  onDiscard,
  isSaving = false,
}) => {
  const [checkedSteps, setCheckedSteps] = useState<boolean[]>(
    new Array(exercise.steps.length).fill(false)
  );
  const [isCompleted, setIsCompleted] = useState(false);
  const [userNotes, setUserNotes] = useState("");
  const [userRating, setUserRating] = useState(5);
  const [userImage, setUserImage] = useState<string | undefined>(undefined);
  const [isHoveringStars, setIsHoveringStars] = useState<number | null>(null);
  const [promptCopied, setPromptCopied] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [selectedPlatform, setSelectedPlatform] = useState<string>(
    IMAGE_PLATFORMS[0].value,
  );

  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(exercise.image_prompt);
      setPromptCopied(true);
      setTimeout(() => setPromptCopied(false), 2000);
    } catch {
      // Clipboard may be unavailable; ignore silently
    }
  };

  const handleOpenPlatform = () => {
    const platform =
      IMAGE_PLATFORMS.find((p) => p.value === selectedPlatform) ??
      IMAGE_PLATFORMS[0];
    window.open(
      platform.buildUrl(exercise.image_prompt),
      "_blank",
      "noopener,noreferrer",
    );
  };

  const handleReferenceUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onSetImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const toggleStep = (index: number) => {
    const updated = [...checkedSteps];
    updated[index] = !updated[index];
    setCheckedSteps(updated);
  };

  const handleCompleteToggle = () => {
    setIsCompleted(!isCompleted);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUserImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    onSaveToSketchbook({
      exercise,
      user_image_url: userImage,
      notes: userNotes,
      rating: userRating,
      duration_spent: parseInt(exercise.estimated_time) || 15,
    });
  };

  return (
    <div className="w-full max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-start animate-fade-in-up">
      {/* Left Column: Reference Image Card (5/12) */}
      <div className="md:col-span-5 flex flex-col gap-4">
        <div className="relative aspect-square w-full bg-white rounded-[32px] overflow-hidden shadow-soft p-3 border-2 border-pink-200">
          {/* Hand Drawn Border */}
          <WavyBorder className="text-pink-300" />
          
          <div className="relative w-full h-full rounded-[24px] overflow-hidden bg-pink-50 flex items-center justify-center">
            {exercise.image_url ? (
              <button
                type="button"
                onClick={() => setZoomOpen(true)}
                aria-label="Click to view enlarged image"
                className="group relative w-full h-full cursor-zoom-in"
              >
                <img
                  src={exercise.image_url}
                  alt={exercise.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span className="absolute bottom-2 right-2 p-2 rounded-full bg-white/85 border border-line shadow-sm text-pink-500 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-4 h-4" />
                </span>
              </button>
            ) : (
              <div className="flex flex-col items-center justify-center gap-2 p-6 text-center text-muted">
                <Sparkle size={32} className="text-pink-400 animate-spin" style={{ animationDuration: "3s" }} />
                <span className="text-sm font-semibold">Creating reference...</span>
              </div>
            )}
          </div>
        </div>

        {/* External image generation panel */}
        {!exercise.image_url && (
          <div className="bg-white border border-pink-200/70 rounded-[24px] p-5 flex flex-col gap-4">
            <div className="flex items-start gap-2.5">
              <div className="w-6 h-6 shrink-0 bg-pink-100 rounded-full flex items-center justify-center text-pink-500 mt-0.5">
                <Sparkle size={16} className="text-pink-500" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-ink">
                  Generate your reference image
                </h4>
                <p className="text-xs text-muted leading-relaxed mt-0.5">
                  Pick a platform below — the prompt is filled in automatically.
                  Generate the image there, then upload it here.
                </p>
              </div>
            </div>

            {/* Step 1: Copy prompt */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold uppercase tracking-wider text-muted">
                1. Copy the image prompt (optional)
              </label>
              <div className="relative">
                <textarea
                  readOnly
                  value={exercise.image_prompt}
                  rows={3}
                  className="w-full bg-cream/40 border border-line rounded-2xl p-3 pr-3 text-xs text-ink/80 leading-relaxed resize-none focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={handleCopyPrompt}
                className="self-start px-3 py-1.5 bg-pink-100 hover:bg-pink-200 text-pink-600 text-xs font-bold rounded-full flex items-center gap-1.5 transition-all active:scale-[0.98] cursor-pointer"
              >
                {promptCopied ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy prompt</span>
                  </>
                )}
              </button>
            </div>

            {/* Step 2: Choose platform */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold uppercase tracking-wider text-muted">
                2. Open the prompt on a platform
              </label>
              <div className="flex flex-wrap gap-2">
                {IMAGE_PLATFORMS.map((platform) => (
                  <button
                    key={platform.value}
                    type="button"
                    onClick={() => setSelectedPlatform(platform.value)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                      selectedPlatform === platform.value
                        ? "bg-pink-500 text-white shadow-soft"
                        : "bg-pink-100/40 text-ink hover:bg-pink-100/80"
                    }`}
                  >
                    {platform.emoji} {platform.label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={handleOpenPlatform}
                className="self-start mt-1 px-3 py-1.5 bg-white border border-line hover:border-pink-300 text-ink hover:text-pink-500 text-xs font-bold rounded-full flex items-center gap-1.5 transition-all active:scale-[0.98] cursor-pointer"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Open with prompt</span>
              </button>
            </div>

            {/* Step 3: Upload result */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold uppercase tracking-wider text-muted">
                3. Upload the generated image
              </label>
              <label className="flex items-center justify-center border border-dashed border-pink-300 hover:bg-pink-50/60 bg-white cursor-pointer rounded-2xl p-3 transition-all text-xs font-semibold text-ink gap-1.5">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleReferenceUpload}
                  className="hidden"
                />
                <Upload className="w-4 h-4 text-pink-500" />
                <span>Upload reference image</span>
              </label>
            </div>
          </div>
        )}

        {/* Tips / Drawing Guidelines */}
        <div className="bg-peach-100/50 border border-peach-200/60 p-5 rounded-[24px]">
            <h4 className="text-xs font-bold uppercase tracking-wider text-peach-400 flex items-center gap-1.5 mb-2">
              <SlLightbulb size={14} className="text-peach-400" /> Fineliner Guidelines
            </h4>
          <ul className="text-xs text-ink/80 flex flex-col gap-1.5 list-disc pl-4 leading-relaxed">
            <li>Keep your pressure extremely light and steady.</li>
            <li>Do not rush the lines. Let the repetition build focus.</li>
            <li>Variations in spacing are natural and add human warmth.</li>
            <li>No rulers! Freehand strokes bring calmness.</li>
          </ul>
        </div>
      </div>

      {/* Right Column: Information & Recipe Steps (7/12) */}
      <div className="md:col-span-7 flex flex-col gap-6">
        <div>
          {/* Badges */}
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="px-3 py-1 bg-pink-100 text-pink-500 rounded-full text-xs font-bold">
              {exercise.difficulty}
            </span>
            <span className="px-3 py-1 bg-peach-100 text-peach-400 rounded-full text-xs font-bold flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {exercise.estimated_time}
            </span>
          </div>

          <h1 className="font-display text-3xl md:text-4xl font-bold text-ink tracking-tight mb-2">
            {exercise.title}
          </h1>

          {/* Golden Rule banner */}
          <div className="bg-pink-50 border-l-4 border-pink-400 p-4 rounded-r-2xl my-4">
              <span className="text-xs font-bold uppercase tracking-wider text-pink-500 block mb-1 flex items-center gap-1.5">
                <SlStar size={14} className="text-pink-500" /> The Golden Rule
              </span>
            <p className="text-sm text-ink font-semibold leading-relaxed">
              &ldquo;{exercise.drawing_rule}&rdquo;
            </p>
          </div>
        </div>

        {/* Interactive Checklist */}
        <div className="bg-white rounded-[24px] p-6 border border-line shadow-sm">
            <h3 className="font-display text-lg font-bold text-ink mb-4 flex items-center gap-2">
              <SlPenTool size={18} className="text-pink-500" /> Drawing Recipe Steps
            </h3>
          <div className="flex flex-col gap-3">
            {exercise.steps.map((step, index) => (
              <div
                key={index}
                onClick={() => toggleStep(index)}
                className={`flex items-start gap-3 p-3 rounded-2xl border transition-all cursor-pointer select-none ${
                  checkedSteps[index]
                    ? "bg-pink-50/50 border-pink-200/60 opacity-70"
                    : "bg-cream/30 border-line hover:border-pink-300"
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-lg border-2 mt-0.5 flex items-center justify-center transition-all shrink-0 ${
                    checkedSteps[index]
                      ? "bg-pink-500 border-pink-500 text-white"
                      : "border-line"
                  }`}
                >
                  {checkedSteps[index] && <Check className="w-3.5 h-3.5" />}
                </div>
                <span className={`text-sm text-ink leading-relaxed ${checkedSteps[index] ? "line-through text-muted" : "font-medium"}`}>
                  {step}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Action: Log Completion */}
        {!isCompleted ? (
          <div className="flex flex-wrap gap-3">
            <button
              id="btn-mark-complete"
              onClick={handleCompleteToggle}
              className="px-6 py-3.5 bg-pink-500 text-white font-bold rounded-2xl flex items-center gap-2 shadow-soft hover:bg-pink-600 active:scale-[0.98] transition-all cursor-pointer text-sm"
            >
              <CheckCircle className="w-4 h-4" />
              <span className="flex items-center gap-1.5">
                <SlFlower size={16} className="text-white" /> I Finished Drawing!
              </span>
            </button>
            <button
              id="btn-regenerate-drawing"
              onClick={onRegenerate}
              className="px-5 py-3.5 bg-white border border-line text-ink hover:text-pink-500 hover:border-pink-300 font-bold rounded-2xl flex items-center gap-2 transition-all cursor-pointer text-sm"
            >
              <RefreshCw className="w-4 h-4" />
              <span>New Concept</span>
            </button>
            <button
              id="btn-discard-exercise"
              onClick={onDiscard}
              className="px-4 py-3.5 bg-cream/50 text-muted hover:text-ink font-semibold rounded-2xl transition-all cursor-pointer text-sm"
            >
              Go Back
            </button>
          </div>
        ) : (
          /* Completion details form */
          <div className="bg-pink-50/70 border border-pink-200/50 rounded-[28px] p-6 flex flex-col gap-5 animate-pop-in">
            <div className="flex justify-between items-center">
              <h3 className="font-display text-lg font-bold text-ink flex items-center gap-1.5">
                <SlPalette size={18} className="text-pink-500" /> Log to Sketchbook
              </h3>
              <button
                onClick={handleCompleteToggle}
                className="text-xs font-semibold text-muted hover:text-pink-500"
              >
                Change status
              </button>
            </div>

            {/* Note Input */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-muted">
                Reflection & notes (How did it feel?)
              </label>
              <textarea
                id="notes-input"
                placeholder="Mind felt very still... lines were slightly shaky but satisfying."
                value={userNotes}
                onChange={(e) => setUserNotes(e.target.value)}
                rows={2}
                className="w-full bg-white border border-line rounded-2xl p-3 text-sm focus:outline-none focus:ring-4 focus:ring-pink-200 focus:border-pink-500 transition-all resize-none"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Rating */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-muted">
                  Mindfulness Rating
                </label>
                <div className="flex gap-1.5 py-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      id={`star-${star}`}
                      onMouseEnter={() => setIsHoveringStars(star)}
                      onMouseLeave={() => setIsHoveringStars(null)}
                      onClick={() => setUserRating(star)}
                      className="transition-transform hover:scale-110 active:scale-95"
                    >
                      <Star
                        className={`w-6 h-6 ${
                          (isHoveringStars !== null ? star <= isHoveringStars : star <= userRating)
                            ? "text-pink-500 fill-current animate-pulse-slow"
                            : "text-pink-200"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Upload a photo of the sketch (tactile UI feature!) */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-muted flex items-center gap-1">
                  <Camera className="w-3.5 h-3.5" />
                  <span>Photo of Sketch (Optional)</span>
                </label>
                <label className="flex items-center justify-center border border-dashed border-pink-300 hover:bg-white/60 bg-white/40 cursor-pointer rounded-2xl p-2.5 transition-all text-xs font-semibold text-ink gap-1.5">
                  <input
                    type="file"
                    accept="image/*"
                    id="sketch-photo-upload"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                  {userImage ? (
                    <span className="text-pink-500 truncate max-w-[150px] flex items-center gap-1.5">
                      <SlFlower size={14} className="text-pink-500" /> Photo attached!
                    </span>
                  ) : (
                    <span>Add physical drawing photo</span>
                  )}
                </label>
              </div>
            </div>

            {/* Save Button */}
            <div className="flex gap-3 mt-1">
              <button
                id="btn-save-entry"
                onClick={handleSave}
                disabled={isSaving}
                className="flex-1 py-3 bg-pink-500 hover:bg-pink-600 text-white font-bold rounded-2xl flex items-center justify-center gap-1.5 shadow-soft active:scale-[0.98] transition-all cursor-pointer text-sm disabled:opacity-70 disabled:cursor-wait"
              >
                {isSaving ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Saving…</span>
                  </>
                ) : (
                  <>
                    <Bookmark className="w-4 h-4 fill-current" />
                    <span>Save to Sketchbook Log</span>
                  </>
                )}
              </button>
              <button
                onClick={() => setIsCompleted(false)}
                className="py-3 px-5 bg-white border border-line text-ink rounded-2xl font-semibold hover:bg-pink-100/40 transition-all cursor-pointer text-sm"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>

      {zoomOpen && exercise.image_url && (
        <ImageZoomModal
          imageUrl={exercise.image_url}
          alt={exercise.title}
          onClose={() => setZoomOpen(false)}
        />
      )}
    </div>
  );
};
export default ActiveExercise;
