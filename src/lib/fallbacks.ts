export interface FallbackExercise {
  title: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  estimated_time: string;
  drawing_rule: string;
  steps: string[];
  image_prompt: string;
  negative_prompt: string;
  image_url: string;
}

export const FALLBACK_EXERCISES: FallbackExercise[] = [
  {
    title: "Flow Pebbles",
    difficulty: "Beginner",
    estimated_time: "20 min",
    drawing_rule: "Draw soft, rounded pebble shapes nestled closely together, and fill each with steady parallel curved lines.",
    steps: [
      "Lightly sketch a few large rounded pebble shapes with an optional pencil guide.",
      "With your black fineliner, trace and solidify the outlines of the pebbles.",
      "Inside each pebble, draw thin, evenly-spaced curved lines following the outer contour.",
      "Fill the entire page with nested pebbles, letting the lines flow automatically.",
      "Sit back and breathe while observing the organic texture."
    ],
    image_prompt: "Minimalist black fineliner pattern of nested organic pebbles filled with thin parallel curved lines on white paper background.",
    negative_prompt: "3D, shadows, shading, color, photorealism, perspective, math fractals, mess.",
    image_url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=500"
  },
  {
    title: "Mindful Ripples",
    difficulty: "Beginner",
    estimated_time: "15 min",
    drawing_rule: "Draw concentric expanding rings from multiple random centers, letting them overlap and merge gracefully.",
    steps: [
      "Choose 3 or 4 random dots on your paper as water drop origins.",
      "Draw small concentric circles expanding outwards from each dot.",
      "When the rings of different origins meet, do not cross them. Let them merge or bend as waves do.",
      "Continue repeating this motion until your page is filled with clean rhythmic ripples.",
      "Take a deep breath and relax your shoulders."
    ],
    image_prompt: "Abstract black ink concentric ripples pattern expanding from multiple centers, clean line art on bright white background.",
    negative_prompt: "3D, shadows, gray scale shading, gradients, color, messy lines, realistic water.",
    image_url: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&q=80&w=500"
  },
  {
    title: "Meditative Spirals",
    difficulty: "Intermediate",
    estimated_time: "25 min",
    drawing_rule: "Draw slow, continuous spirals starting from the center, focusing on keeping the gap between lines perfectly even.",
    steps: [
      "Place your pen in the very center of a clean white sheet.",
      "Slowly draw an outward-coiling spiral, moving with a steady, relaxed wrist.",
      "Keep the distance between the spiral coils uniform and narrow (about 2-3mm).",
      "If your hand shakes, simply continue. Shakes add unique organic beauty to the pattern.",
      "Fill the entire page with one single giant meditative coil."
    ],
    image_prompt: "Simple elegant black ink giant spiral on white notebook paper background, minimalist hand drawn line art.",
    negative_prompt: "color, 3D, digital rendering, hyper detailed, perfect vector, shading, shadow.",
    image_url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=500"
  },
  {
    title: "Contour Ribbons",
    difficulty: "Intermediate",
    estimated_time: "30 min",
    drawing_rule: "Draw organic wavy lines across the paper, then nest successive lines close to each other to create topographical ribbon structures.",
    steps: [
      "Draw 2 or 3 long, gentle flowing wavy lines from one edge of your paper to the other.",
      "Now, draw new lines immediately next to the original ones, mirroring their curves exactly.",
      "Keep a very tight, consistent spacing (1mm) between these lines.",
      "Watch as the waves compress and expand, naturally forming topographical valleys and ridges.",
      "Ensure you take a 10-second stretch break after every 10 lines."
    ],
    image_prompt: "Topographical wave current lines pattern, elegant black ink fineliner on clean paper background.",
    negative_prompt: "shading, 3D illusion, realism, colors, gradients, Voronoi, fractals.",
    image_url: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&q=80&w=500"
  },
  {
    title: "Soft Nesting Squares",
    difficulty: "Beginner",
    estimated_time: "15 min",
    drawing_rule: "Draw simple hand-drawn squares, nesting smaller squares inside them continuously until you reach the center.",
    steps: [
      "Draw a medium-sized square with rounded corners freehand on your paper.",
      "Draw another slightly smaller square inside it, keeping the margins even.",
      "Repeat this nesting action until there is no space left in the center.",
      "Create several grids of these nesting squares next to each other.",
      "Breathe rhythmically with each corner your pen turns."
    ],
    image_prompt: "Minimalist black pen pattern of nested hand-drawn square elements, cozy sketchbook grid art on white paper.",
    negative_prompt: "shading, realistic shadow, 3D, computer generated, colorful, perfect math geometric grid.",
    image_url: "https://images.unsplash.com/photo-1618005198143-e5283b519a7f?auto=format&fit=crop&q=80&w=500"
  },
  {
    title: "Dotted Meadow",
    difficulty: "Beginner",
    estimated_time: "10 min",
    drawing_rule: "Create a soothing composition of tiny stippled dots that gather closely in some areas and disperse gracefully into open white space.",
    steps: [
      "Select a curved flow-line or path across your page where the 'meadow' is densest.",
      "Gently tap your fineliner to create tiny crisp black dots along this path.",
      "Slowly move outwards, making the dots further and further apart (gradient density).",
      "Let the dots disperse entirely into wide, peaceful white negative space.",
      "Listen to the soft, rhythmic tapping sound of your pen."
    ],
    image_prompt: "Delicate stippling dot art pattern in black ink on clean white background, minimalist dispersing organic particles.",
    negative_prompt: "messy lines, color, 3D, solid shapes, digital noise.",
    image_url: "https://images.unsplash.com/photo-1604871000636-074fa5117945?auto=format&fit=crop&q=80&w=500"
  },
  {
    title: "Botanical Veins",
    difficulty: "Intermediate",
    estimated_time: "20 min",
    drawing_rule: "Draw elegant elongated leaf contours, and fill the inner sections with parallel branching diagonal veins.",
    steps: [
      "Draw several flowing leaf or petal shapes intersecting or floating gracefully.",
      "Draw a single central spine or vein down the middle of each leaf shape.",
      "Draw closely-packed diagonal parallel lines branching from the spine outwards to the leaf boundary.",
      "Keep your hand light and let the diagonal strokes be extremely uniform.",
      "Observe how the botanical structure brings a sense of natural peace."
    ],
    image_prompt: "Minimal black ink botanical leaves and parallel veins pattern on white paper background, fine line sketch.",
    negative_prompt: "colors, realism, photorealistic, 3D volume, shadow, muddy shading.",
    image_url: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&q=80&w=500"
  },
  {
    title: "Zen Web Grid",
    difficulty: "Advanced",
    estimated_time: "30 min",
    drawing_rule: "Draw a soft, hand-drawn grid, then arch concentric curved web lines inside each grid cell to form a woven lace texture.",
    steps: [
      "Draw a soft, loose grid of vertical and horizontal lines over your drawing area.",
      "Inside each grid box, draw nested concentric arcs connecting adjacent sides.",
      "Focus on keeping your hand incredibly steady to maintain the delicate lace alignment.",
      "Repeat for all grid boxes, creating an intricate but relaxing woven texture.",
      "Celebrate the slow, beautiful structure you built with simple curves."
    ],
    image_prompt: "Delicate hand drawn black ink web grid pattern, woven line art on white background.",
    negative_prompt: "shading, 3D, shadows, vector graphic, color, high contrast digital lines.",
    image_url: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&q=80&w=500"
  }
];

export function getFallbackExercise(style: string, difficulty: string): FallbackExercise {
  // Filter by style first if specified
  let matches = FALLBACK_EXERCISES;

  if (style && style !== "any") {
    // Check if any title or rule contains style keyword
    const styleKeyword = style.toLowerCase();
    const styleMatches = FALLBACK_EXERCISES.filter(
      (ex) =>
        ex.title.toLowerCase().includes(styleKeyword) ||
        ex.drawing_rule.toLowerCase().includes(styleKeyword) ||
        ex.image_prompt.toLowerCase().includes(styleKeyword)
    );
    if (styleMatches.length > 0) {
      matches = styleMatches;
    }
  }

  // Filter by difficulty if specified
  if (difficulty && difficulty !== "All" && difficulty !== "any") {
    const diffMatches = matches.filter(
      (ex) => ex.difficulty.toLowerCase() === difficulty.toLowerCase()
    );
    if (diffMatches.length > 0) {
      matches = diffMatches;
    }
  }

  // Pick a random match
  const randomIndex = Math.floor(Math.random() * matches.length);
  return matches[randomIndex];
}
