# Replace Emojis with Streamline Core Duo Free Icons

## Context
The Abstracta app (`abstracta-next`) sprinkles Unicode emojis throughout its UI for decorative/section headings. The user wants **no emojis** — every emoji must be replaced with a proper icon from **Streamline Core Duo Free** (the real CC BY 4.0 set, added as local React components). The hand-drawn custom doodles in `src/components/decor/Doodles.tsx` (Bunny, SleepyCat, Teddy, Coffee, Notebook, Bow, Flower, Star, Heart, Sparkle, WavyBorder) are **kept as-is** — they are illustrations, not emoji replacements.

Streamline Core Duo Free lives open-source at `github.com/webalys-hq/streamline-vectors` under `core/duo/**` (CC BY 4.0, requires a credit link to https://streamlinehq.com). We will vendor the needed SVGs locally and wrap them as React components matching the existing `Doodles.tsx` `DoodleProps` interface (`{ size, className, ...svgProps }`) so they drop in seamlessly.

## Complete Emoji Inventory (found in source)
Every emoji occurrence (file:line):

| Emoji | Meaning | Where used | Streamline Duo Free replacement (file: `core/duo/<category>/<file>.svg`) |
|-------|---------|-----------|---------------------------------------------------|
| 🌸 | flower / cozy accent | Header.tsx:66, ActiveExercise.tsx:177,281, GenerationPanel? no / constants.ts:11,12 / page.tsx:153,155,323 | `nature-ecology/flower.svg` |
| 〰️ | wavy lines | Footer.tsx:25, constants.ts:14 | `interface-essential/wind-flow-1.svg` (wavy line) |
| 💡 | tip / guidelines | ActiveExercise.tsx:95 | `interface-essential/lightbulb.svg` |
| 🌟 | star / golden rule | ActiveExercise.tsx:127 | `interface-essential/star-1.svg` |
| ✍️ | pen / steps | ActiveExercise.tsx:138 | `interface-essential/pen-tool.svg` |
| 🎲 | remix / dice | ActiveExercise.tsx:195, page.tsx:180 | `interface-essential/shuffle.svg` (closest Duo match) |
| 🎨 | palette / log | ActiveExercise.tsx:211 | `interface-essential/paint-palette.svg` |
| 💖 | heart / logged | page.tsx:232 | `interface-essential/heart.svg` |
| 🗑️ | trash / deleted | page.tsx:254 | `interface-essential/delete-1.svg` |
| 📖 | book / sketchbook | page.tsx:364 | `work-education/book-reading.svg` |
| 🍃 | leaf / organic style | GenerationPanel.tsx:60 | `nature-ecology/leaf.svg` |
| 📈 | chart / difficulty | GenerationPanel.tsx:84 | `interface-essential/trending-content.svg` |
| ⏱️ | clock / time | GenerationPanel.tsx:109 | `interface-essential/circle-clock.svg` |
| 🌈 | rainbow / mood | GenerationPanel.tsx:128 | `nature-ecology/rainbow.svg` |
| 📐 | geometry / style | constants.ts:13 | `interface-essential/pentagon.svg` (or a geometry shape) |
| 🌊 | wave / ripple | constants.ts:15 | `nature-ecology/tidal-wave.svg` |
| 🌀 | spiral | constants.ts:16 | `interface-essential/spiral-shape.svg` |
| 🧘 | meditation / calm | constants.ts:35 | `interface-essential/peace-hand.svg` (or `user-single-neutral-male`) |
| 🧸 | teddy / playful | constants.ts:36 | `interface-essential/heart.svg` (no teddy in Duo free; use `heart` or keep text) — see note |
| 🎯 | target / focused | constants.ts:37 | `money-shopping/target.svg` |
| ✨ | sparkle / dreamy | constants.ts:38 | `interface-essential/magic-wand-2.svg` (sparkle-like) |

> Note on 🧸 (teddy bear): Streamline Core Duo Free has no teddy. Replace with `heart.svg` (playful → cozy) OR keep the label text only. Will confirm during impl; default = `heart`.

## Plan

### 1. Vendor Streamline Core Duo Free SVGs locally
- Create `src/components/icons/streamline/` and download each needed SVG from raw GitHub:
  `https://raw.githubusercontent.com/webalys-hq/streamline-vectors/main/core/duo/<category>/<file>.svg`
- Needed files (category/file):
  - `nature-ecology/flower.svg`, `nature-ecology/leaf.svg`, `nature-ecology/rainbow.svg`, `nature-ecology/tidal-wave.svg`
  - `interface-essential/wind-flow-1.svg`, `interface-essential/lightbulb.svg`, `interface-essential/star-1.svg`, `interface-essential/pen-tool.svg`, `interface-essential/shuffle.svg`, `interface-essential/paint-palette.svg`, `interface-essential/heart.svg`, `interface-essential/delete-1.svg`, `interface-essential/trending-content.svg`, `interface-essential/circle-clock.svg`, `interface-essential/pentagon.svg`, `interface-essential/spiral-shape.svg`, `interface-essential/peace-hand.svg`, `interface-essential/magic-wand-2.svg`
  - `work-education/book-reading.svg`
  - `money-shopping/target.svg`

### 2. Create a wrapper component module `src/components/icons/StreamlineIcons.tsx`
- Define `StreamlineIconProps = React.SVGProps<SVGSVGElement> & { size?: number; className?: string }` (same shape as `DoodleProps`).
- For each icon, create a component that inlines the Streamline `<path>`/markup, sets `width/height={size}`, `viewBox` from the source SVG, `fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"` (Duo uses two-tone; preserve its original fills where present but allow `currentColor`).
- Export named components: `SlFlower, SlWave, SlLightbulb, SlStar, SlPenTool, SlShuffle, SlPalette, SlHeart, SlTrash, SlTrending, SlClock, SlPentagon, SlSpiral, SlPeace, SlMagic, SlBook, SlTarget, SlLeaf, SlRainbow, SlTidal` (etc.).

### 3. Replace emojis in each file
- **Header.tsx:66** `<span>🌸</span>` → `<SlFlower size={14} className="text-pink-400" />`
- **Footer.tsx:25** `〰️` in text → replace with `<SlWave .../>` or remove; keep prose clean.
- **ActiveExercise.tsx** — replace 💡(95), 🌟(127), ✍️(138), 🌸(177,281), 🎲(195), 🎨(211) with the matching `Sl*` components.
- **GenerationPanel.tsx** — replace 🍃(60), 📈(84), ⏱️(109), 🌈(128) with `SlLeaf`, `SlTrending`, `SlClock`, `SlRainbow`.
- **page.tsx** — replace 🌸(153,155,323), 💖(232), 🗑️(254), 📖(364), 🎲(180) with `Sl*` components.
- **constants.ts** — these emoji are inside preset **labels** (button text shown to users), e.g. `"Surprise Me 🌸"`, `"Organic Pebbles & Cells 🍃"`, etc. Replace emoji in each label string with a Streamline icon rendered next to the label (the preset objects only carry `value`/`label` text, so the icon must be rendered at the call site where `preset.label` is displayed — i.e. in `GenerationPanel.tsx` and the mood/style selects). Simplest: strip emoji from the `label` strings in `constants.ts` and add the icon in the JSX where labels render. Map each preset value → its `Sl*` icon.

### 4. Attribution (license requirement)
- Add a visible credit in `Footer.tsx` (small text) and/or a comment: "Icons: Streamline Core Duo Free — CC BY 4.0 (streamlinehq.com)". The existing footer already has copyright; append the Streamline credit line.

### 5. Verify
- `npm run lint` (tsc --noEmit) must pass.
- `npm run build` (or `next build`) to confirm no runtime/type errors.
- Grep the codebase for any remaining emoji characters to confirm zero remain (excluding the custom Doodles SVGs which contain no emoji).

## Files touched
- NEW: `src/components/icons/StreamlineIcons.tsx`
- NEW: `src/components/icons/streamline/*.svg` (downloaded)
- EDIT: `src/components/layout/Header.tsx`
- EDIT: `src/components/layout/Footer.tsx`
- EDIT: `src/components/home/ActiveExercise.tsx`
- EDIT: `src/components/generation/GenerationPanel.tsx`
- EDIT: `src/app/page.tsx`
- EDIT: `src/lib/constants.ts`

## Notes / risks
- Streamline Duo SVGs use two-tone (two `fill`/`stroke` opacities). Wrapper will preserve original two-tone by keeping the SVG's own paths; `currentColor` drives the primary tone. This stays visually on-brand with the pink palette via `className="text-pink-400"`.
- No `teddy` / `meditation-figure` in Duo free → pragmatic substitution noted above; will confirm exact choice during implementation.
- The existing `lucide-react` icons (Sparkles, Flame, BookOpen, Check, etc.) are NOT emojis and are left untouched.
