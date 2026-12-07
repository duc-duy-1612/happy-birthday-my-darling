# happy birthday, bubby! — Interactive Birthday Experience

A full-fidelity frontend reconstruction of the pastel pixel-art retro-OS interactive birthday surprise shown in the workspace reference video (`ig_enzayamakes_DgSflqvvnrl_001_video.mp4`).

## Features & Experience Flow

1. **Opening Gate (Cascading Retro Error Popups):** Classic cocoa-brown Windows-style dialogs featuring a flickering pixel birthday cake. Clicking `No` and `Ignore` cascades stacked error popups (`"OOOPS ERROR! Try it, please."` → `"Are you sure about that? Give me a chance."`) until the giant `Ok` button invites you into the celebration.
2. **Welcome & Finale Greeting (`happy / birthday, / bubby!`):** Three tilted white paper sticker cards with sequential blur-to-sharp entrance over a full-bleed pastel pixel-art forest landscape.
3. **Interactive Desktop Hub:** Four pixel-art gift icons (Vinyl, Camera, Pink Open Envelope, Blue `?` Block) swooping into place with spring choreography:
   - **Music Player Modal:** Spotify-styled `"You're beautiful"` playlist card with Play/Pause, track switching, animated equalizer bars, live local Web Audio API music-box synth, and a synchronized spinning pixel vinyl record.
   - **`your Seasons` Photo Scrapbook Modal:** Asymmetric editorial layout of 7 scalloped postage-stamp framed photos with staggered blur-to-sharp reveal and click-to-inspect lightbox.
   - **Birthday Letter Modal:** Character-by-character lowercase monospace typewriter note (`"to my special one, ..."`) paired with a swaying pixel-art pink rose bouquet.
   - **Birthday Portrait & Wishes Modal (`?`):** Circular portrait crowned with a tilted yellow confetti pixel party hat, overlapping pixel birthday cake, 8 twinkling colorful pixel stars, and 9 arced personality compliments. Closing this modal dissolves warmly back into the `"happy birthday, bubby!"` finale.

## Tech Stack

- **React 19** + **TypeScript** (strict mode)
- **Vite 6**
- **Framer Motion** (coordinated scene/modal transitions, spring icon choreography, `prefers-reduced-motion` support)
- **Bundled Local Typography:** `@fontsource/inter`, `@fontsource/ibm-plex-mono`, `@fontsource/quicksand`
- **Custom Pixel-Art SVGs & Modular CSS Tokens** (`src/styles/tokens.css`, `src/styles/global.css`)
- **Web Audio API** deterministic melody synthesizer (`src/lib/audioPlayer.ts`)

## Getting Started

```bash
# Install dependencies
npm install

# Run local development server
npm run dev

# Type-check (strict TypeScript)
npm run typecheck

# Build production bundle
npm run build

# Preview production build locally
npm run preview
```

## Project Structure

```
src/
├── App.tsx                         # Scene state machine, finale glow dissolve, ARIA live status
├── main.tsx                        # Local font imports, MotionConfig reducedMotion="user"
├── data/experienceContent.ts       # Centralized copy, tracks, photos, compliments
├── lib/audioPlayer.ts              # Zero-dependency Web Audio music-box synthesizer
├── styles/
│   ├── tokens.css                  # Design tokens (colors, fonts, radii, shadows)
│   └── global.css                  # Scene layouts, scalloped postage-stamp borders, responsive CSS
├── assets/extracted/               # Reference-extracted photos & playlist cover art
└── components/
    ├── PastelForestBg.tsx          # Layered pastel pixel-art forest landscape SVG
    ├── RetroModal.tsx              # Reusable pastel cream OS window chrome (_ / X)
    ├── OpeningGate.tsx             # 3-step cascading retro error dialogs
    ├── HeroGreeting.tsx            # "happy / birthday, / bubby!" tilted sticker cards
    ├── DesktopHub.tsx              # 4 pixel gift icons with swoop/tumble choreography
    ├── modals/
    │   ├── MusicModal.tsx
    │   ├── SeasonsModal.tsx
    │   ├── LetterModal.tsx
    │   └── SurpriseModal.tsx
    └── pixels/                     # Crisp-edge pixel-art SVG sprites
```

## Documentation & Verification Artifacts

- [`docs/VIDEO_REVERSE_ENGINEERING_SPEC.md`](./docs/VIDEO_REVERSE_ENGINEERING_SPEC.md) — Forensic storyboard, design tokens, animation & interaction inventory
- [`docs/IMPLEMENTATION_PLAN.md`](./docs/IMPLEMENTATION_PLAN.md) — Architecture, state machine, and execution plan
- [`docs/VISUAL_FIDELITY_REPORT.md`](./docs/VISUAL_FIDELITY_REPORT.md) — Side-by-side comparison sheets, refinement log, and QA results

> **Reference Asset Integrity:** The original video `ig_enzayamakes_DgSflqvvnrl_001_video.mp4` is kept completely untouched in the workspace root and excluded from `dist/`.
