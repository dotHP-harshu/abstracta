import { DrawingPreferences } from "../types";

export const DEFAULT_PREFERENCES: DrawingPreferences = {
  difficulty: "All",
  style: "any",
  time: "any",
  mood: "any",
};

export const STYLE_PRESETS = [
  { value: "any", label: "Surprise Me" },
  { value: "organic", label: "Organic Pebbles & Cells" },
  { value: "geometric", label: "Soft Minimal Geometry" },
  { value: "flow", label: "Mindful Flow Lines" },
  { value: "waves", label: "Calming Water Ripples" },
  { value: "spirals", label: "Meditative Spirals & Shells" },
];

export const DIFFICULTY_PRESETS = [
  { value: "All", label: "Any Skill Level" },
  { value: "Beginner", label: "Beginner (1 repeated action)" },
  { value: "Intermediate", label: "Intermediate (slight coordination)" },
  { value: "Advanced", label: "Advanced (steady rhythm)" },
];

export const TIME_PRESETS = [
  { value: "any", label: "Any duration" },
  { value: "10 min", label: "Quick Break (10m)" },
  { value: "20 min", label: "Sweet Spot (20m)" },
  { value: "30 min", label: "Deep Focus (30m)" },
];

export const MOOD_PRESETS = [
  { value: "any", label: "Any mood" },
  { value: "calm", label: "Calm & Quiet" },
  { value: "playful", label: "Light & Playful" },
  { value: "focused", label: "Centered & Focused" },
  { value: "dreamy", label: "Soft & Flowing" },
];

// Toggle to re-enable in-app Gemini image generation later.
// While false, the app skips /api/image-gen and always shows the
// external prompt-injection panel instead.
export const IMAGE_GEN_ENABLED = false;

// Only platforms that support prefilling the prompt via URL are listed here,
// so we can auto-inject the image prompt when opening them.
export const IMAGE_PLATFORMS = [
  {
    value: "chatgpt",
    label: "ChatGPT",
    emoji: "💬",
    buildUrl: (prompt: string) =>
      `https://chatgpt.com/?q=${encodeURIComponent(prompt)}`,
  },
  {
    value: "aistudio",
    label: "Google AI Studio",
    emoji: "✨",
    buildUrl: (prompt: string) =>
      `https://aistudio.google.com/prompts/new_chat?prompt=${encodeURIComponent(prompt)}`,
  },
];

export const LOADING_TIPS = [
  "Breathe in slowly... and let it out.",
  "Get your black fineliner ready. Any piece of scrap paper will do!",
  "Nature doesn't draw straight lines. Your curves are perfect just as they are.",
  "Repetition is active meditation. Let your hand move automatically.",
  "Focus on the gentle scratch of the pen against the paper.",
  "Drawing is not about making a masterpiece, it's about being present.",
  "Relax your shoulders. Shake out your drawing hand.",
  "Sip some water or tea while we sketch your drawing recipe.",
  "There are no mistakes in abstract doodles, only happy variations.",
  "Feel the rhythm of your breathing matching your steady pen strokes."
];

export const PREFERRED_STYLES_PROMPT = `
- Organic cells: soft round blobs, bubble packing, tree rings, pebbles.
- Ripples: concentric curves, wave interference, water drops.
- Pebbles: soft rounded shapes, riverbed rocks.
- Spirals: shell-like nested curves, simple spirals, concentric circles.
- Flow lines: flowing ribbons, contour topography, wind current vectors.
- Leaves: simple botanical leaf veins, petals.
- Minimal geometry: rounded triangles, soft square nesting.
- No 3D, no realism, no complex architecture, no math diagrams.
`;
