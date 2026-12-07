# Implementation Plan — Happy Birthday Darling (Video-to-Code Replication)

## 1. Technology Stack Selection

| Layer | Choice | Rationale |
|---|---|---|
| **Framework** | React 19 + TypeScript (strict) | Component modularity, clean state transitions, strict type safety |
| **Build Tool** | Vite 6 | Fast dev/preview, clean production bundling, excludes immutable reference MP4 |
| **Motion** | `framer-motion` | Exact spring/swoop hub entrances, blur-to-sharp stagger choreography, modal AnimatePresence, smooth reduced-motion support |
| **Styling** | Modular CSS + CSS Custom Properties (`src/styles/tokens.css`) | Pixel-crisp borders, SVG mask/scalloped postage-stamp frames, zero bloat, deterministic styling |
| **Typography** | `@fontsource/inter`, `@fontsource/ibm-plex-mono`, `@fontsource/quicksand` | 100% locally bundled fonts matching reference hierarchy with zero CDN flakiness |
| **Graphics** | Custom crisp-edge pixel-art SVGs + layered pastel pixel forest SVG + cleanly extracted local photo assets | Resolution-independent pixel art (`shape-rendering="crispEdges"`) paired with authentic reference photography |
| **Audio** | Native Web Audio API synthesizer (`src/lib/audioPlayer.ts`) | Reliable local melody playback synchronized with the Music Modal player and vinyl spin with zero external network dependencies |

## 2. Project Directory Architecture

```
d:\IT for you\happy birthday darling\
├── ig_enzayamakes_DgSflqvvnrl_001_video.mp4   # Immutable source reference (untouched, excluded from dist/)
├── docs/
│   ├── VIDEO_REVERSE_ENGINEERING_SPEC.md
│   ├── IMPLEMENTATION_PLAN.md
│   └── VISUAL_FIDELITY_REPORT.md
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── data/
    │   └── experienceContent.ts               # Centralized copy, playlist tracks, gallery items, compliments
    ├── lib/
    │   └── audioPlayer.ts                     # Deterministic Web Audio gentle melody engine
    ├── styles/
    │   ├── tokens.css                         # Forensic color, spacing, radius, shadow, typography tokens
    │   └── global.css                         # Reset, accessibility focus rings, postage-stamp & retro styles
    ├── assets/
    │   └── extracted/                         # Reference-extracted photos & album cover collage
    └── components/
        ├── PastelForestBg.tsx                 # Full-bleed pastel pixel-art forest landscape
        ├── RetroModal.tsx                     # Reusable pastel cream OS window chrome (_ / X + inner hairline)
        ├── OpeningGate.tsx                    # 3-step cascading retro brown-bordered error dialogs
        ├── HeroGreeting.tsx                   # "happy / birthday, / bubby!" tilted sticker cards
        ├── DesktopHub.tsx                     # 4 pixel icons with curved swoop/tumble entrance
        ├── modals/
        │   ├── MusicModal.tsx                 # Spotify-style playlist card + spinning pixel vinyl
        │   ├── SeasonsModal.tsx               # "your Seasons" 7 postage-stamp photo scrapbook
        │   ├── LetterModal.tsx                # Typewriter birthday letter + swaying pixel flower bouquet
        │   └── SurpriseModal.tsx              # Circular portrait + hat + cake + 8 stars + 9 compliments
        └── pixels/
            ├── PixelCake.tsx
            ├── PixelVinyl.tsx
            ├── PixelCamera.tsx
            ├── PixelEnvelope.tsx
            ├── PixelQuestionBlock.tsx
            ├── PixelBouquet.tsx
            ├── PixelPartyHat.tsx
            └── PixelStar.tsx
```

## 3. State Machine & Navigation Flow

```
opening (step 0 → 1 → 2)
   │  [Yes / Start / Ok]
   ▼
greeting ("happy / birthday, / bubby!")
   │  [Click / Enter / Space]
   ▼
hub (4 Pixel Icons: vinyl | camera | envelope | surprise)
   ├── vinyl    ──► MusicModal    ──[X]──► hub
   ├── camera   ──► SeasonsModal  ──[X]──► hub
   ├── envelope ──► LetterModal   ──[X]──► hub
   └── surprise ──► SurpriseModal ──[X]──► finale glow dissolve ──► greeting (finale mode)
```

- All states are strictly typed (`SceneState`, `ModalId`).
- Closing `SurpriseModal` triggers the warm cream-white glow dissolve into the open forest followed by the `happy birthday, bubby!` finale reveal, exactly matching `00:23–00:24` of the video. From the finale, clicking anywhere returns to the `hub` (and a tiny discreet reset button allows replaying the opening gate).

## 4. Execution Phases & Verification Gates

1. **Scaffold & Assets (Phase 3a):** Initialize `package.json`, install dependencies, extract the 9 local reference imagery crops cleanly from scratch frames into `src/assets/extracted/`.
2. **Core UI & Pixel Sprites (Phase 3b):** Implement design tokens, pastel pixel forest backdrop, and all 8 crisp pixel-art SVGs.
3. **Scenes, Modals & Motion (Phase 3c + Phase 4):** Implement `OpeningGate`, `HeroGreeting`, `DesktopHub`, all 4 modals, Web Audio synth, and exact choreography.
4. **Responsive & Accessibility (Phase 5):** Validate `1280×720` (canonical video ratio), `1024×768` (tablet), and `375×812` (mobile) with zero horizontal overflow and WCAG 2.2 AA compliance.
5. **Visual Fidelity Loop (Phase 6):** Launch production/dev server, drive Microsoft Edge via headless/Playwright automation to capture screenshots at every single scene & modal state, visually compare side-by-side against extracted reference frames, and iterate on every visual/proportion/color/timing discrepancy.
6. **Technical QA & Final Docs (Phase 7 + Phase 8):** Run `npm run typecheck`, `npm run build`, verify 0 console errors / 0 failed network requests / source video SHA-256 unchanged, and write `docs/VISUAL_FIDELITY_REPORT.md` and `README.md`.
