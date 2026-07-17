<div style="display:flex; justify-content:center; align-items:center; flex-direction:column;" >
<img src="./src/app/icon.svg" height="50" width="50" />
<h1 style="text-align:center">Abstracta — Cozy AI Sketchbook Companion</h1>
</div>


A Next.js application that generates mindful, repetitive pen drawing exercises to help people build a relaxing drawing habit. Grab a black fineliner, turn off notifications, and enjoy 10–30 minutes of pure analog flow.

## Features

- **AI-Powered Exercise Generation** — Groq generates unique drawing prompts based on difficulty, style, time, and mood preferences
- **Reference Image Generation** — Gemini AI can produce clean fineliner reference images for each exercise
- **Sketchbook Journal** — Save completed exercises, upload photos of your physical sketches, rate them, and track your drawing habit
- **Cloud Storage** — Server-backed entries via Turso (libSQL) with Cloudinary for image hosting
- **Habit Tracking** — Streak counter, total duration, and completed sketch statistics
- **Filter & Search** — Search, filter by difficulty, and sort your sketchbook entries
- **Authentication** — Password-protected access with secure session cookies (JWT via jose)
- **Offline Fallback** — Works without AI keys by falling back to curated offline exercises

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Database | Turso / libSQL (SQLite-compatible) |
| Image Storage | Cloudinary |
| Prompt Generation | Groq (OpenAI-compatible API) |
| Image Generation | Google Gemini (`gemini-2.5-flash-image`) |
| Auth | jose (JWT) + `node:crypto` timing-safe comparison |
| Animations | Motion (Framer Motion successor) |
| Icons | Lucide React |

## Getting Started

### Prerequisites

- Node.js 18+
- A [Groq API key](https://console.groq.com) (required for prompt generation)
- A [Turso account](https://turso.tech) (for cloud database)
- A [Cloudinary account](https://cloudinary.com) (for image storage)
- Optional: [Google Gemini API key](https://aistudio.google.com) for auto image generation

### Installation

```bash
git clone https://github.com/dothp-harshu/abstracta
cd abstracta
npm install
```

### Configuration

Copy the example environment file and fill in your values:

```bash
cp .env.example .env.local
```

| Variable | Required | Description |
|----------|----------|-------------|
| `GEMINI_API_KEY` | No | Gemini API key for reference image generation |
| `GROQ_API_KEY` | Yes | Groq API key for prompt generation |
| `APP_URL` | Yes | Your deployed app URL |
| `TURSO_DATABASE_URL` | Yes | Turso database URL (or `file:local.db` for local SQLite) |
| `TURSO_AUTH_TOKEN` | No | Turso auth token (not needed for local SQLite) |
| `CLOUDINARY_CLOUD_NAME` | No | Cloudinary cloud name for image uploads |
| `CLOUDINARY_API_KEY` | No | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | No | Cloudinary API secret |
| `AUTH_USERNAME` | Yes | Login username |
| `AUTH_PASSWORD` | Yes | Login password |
| `AUTH_SECRET` | Yes | Session signing secret (>= 16 chars, e.g. `openssl rand -base64 32`) |

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). You'll be redirected to the login page.

### Production Build

```bash
npm run build
npm start
```

## How It Works

1. **Set Preferences** — Choose difficulty, style, time, and mood
2. **Generate** — The app calls Groq to create a unique drawing recipe with step-by-step instructions
3. **Get Reference** — Optionally generate a reference image via Gemini, or open the prompt in ChatGPT / Google AI Studio
4. **Draw** — Follow the steps with a black fineliner on white paper
5. **Save** — Log your completed exercise, optionally upload a photo of your physical sketch
6. **Track** — Build your streak and watch your sketchbook grow

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── entries/        # CRUD for sketchbook entries
│   │   ├── image-gen/      # Gemini image generation endpoint
│   │   ├── login/          # Authentication endpoint
│   │   ├── logout/         # Session destroy
│   │   ├── me/             # Current session check
│   │   └── prompt-gen/     # Groq prompt generation endpoint
│   ├── login/              # Login page
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main app (generator + sketchbook)
│   └── globals.css         # Global styles + Tailwind
├── components/
│   ├── decor/              # Decorative doodle elements
│   ├── gallery/            # Sketchbook grid, filters, empty state
│   ├── generation/         # Preference panel, generation UI
│   ├── home/               # Active exercise display
│   ├── icons/              # Custom SVG icons
│   ├── layout/             # Header, footer
│   ├── loading/            # Generating overlay
│   └── modal/              # Image preview modal
├── lib/
│   ├── auth.ts             # Credential verification (timing-safe)
│   ├── cloudinary.ts       # Image upload/delete helpers
│   ├── constants.ts        # Style presets, platform links, tips
│   ├── db.ts               # Turso/libSQL database client + schema
│   ├── gemini.ts           # Gemini AI client initialization
│   ├── groq.ts             # Groq client initialization
│   └── session.ts          # JWT session sign/verify
├── middleware.ts           # Auth middleware (session gating)
└── types.ts               # TypeScript interfaces
```

