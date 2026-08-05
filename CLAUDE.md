# CLAUDE.md

## Project Overview

26DaysDevotion (與神一對一) — a 26-day devotional journey app built as a single-page interactive map. Users explore a 2-map journey with 26 day markers, YouTube video devotionals, scripture journaling, and hidden treasure discoveries.

## Tech Stack

- React 18.3 + TypeScript 5.8 + Vite 5.4 (SWC plugin)
- Tailwind CSS 3.4 + shadcn/ui (Radix primitives)
- Framer Motion 12 for animations
- Capacitor 8 for iOS/Android native builds
- React Router DOM 6 for routing
- TanStack React Query 5
- Vitest 4 + Testing Library

## Commands

```bash
npm run dev       # Dev server on port 8080
npm run build     # Production build
npm run test      # Run tests
npm run lint      # Lint
```

## Architecture

### Routes (`src/App.tsx`)
- `/` → `Index.tsx` → `JourneyMap.tsx` (main app)
- `/privacy-policy` → `PrivacyPolicy.tsx`
- `*` → `NotFound.tsx`

### Core Component: `JourneyMap.tsx`
- Wraps 2 map images (4364×3088) with `react-zoom-pan-pinch` (0.5x-4x zoom)
- Renders 26 `DayMarker` components positioned by percentage coordinates
- Renders 6 `TreasureMarker` components (hidden when found)
- Map switching via left/right arrows + dot indicators
- State persisted in localStorage: `journeyProgress`, `journeyVisited`, `foundTreasures`, `journeyNotes`

### Data (`src/data/`)
- `journeyData.ts`: 26 `JourneyDay` entries with positions, phases, YouTube IDs
- `treasureData.ts`: 6 hidden scripture treasures

### Phases
| Phase      | Days    | Color    |
|------------|---------|----------|
| heart      | 1-6     | coral    |
| prayer     | 8-13    | gold     |
| scripture  | 15-20   | lavender |
| life        | 22-26   | mint     |

Church days at 7, 14, 21 (no YouTube videos).

### Key Patterns
- YouTube: iframe embed on web, `@capacitor/browser` external open on native
- Markers use `pointer-events-none` container + `pointer-events-auto` children
- Map image `aspect-ratio: 4364/3088` (NOT 16:9)
- iOS: `apple-mobile-web-app-capable`, `viewport-fit=cover` for fullscreen PWA

## Notes
- `ProgressBar.tsx`, `TreasureChestModal.tsx`, `NavLink.tsx` — removed (unused)
- Background music (`BackgroundMusic.tsx`, `bgm*.mp3`) — removed
- Only 5 shadcn/ui components kept: button, tooltip, scroll-area, toast, toaster
- Docs in `docs/` directory
