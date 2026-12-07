# Video Reverse Engineering Specification

## 1. Phase 0 — Workspace & Source Video Validation

- **Workspace Path:** `d:\IT for you\happy birthday darling`
- **Initial State:** Empty apart from `.agents/` configuration directory and one immutable reference video file.
- **Source Video File:** `d:\IT for you\happy birthday darling\ig_enzayamakes_DgSflqvvnrl_001_video.mp4`
- **Integrity Hash (SHA-256):** `2E84D9E752603074793D420E60D164223C594A3B503EEAFAC26BC818EDB24D82`
- **File Size:** `1,945,772 bytes` (1.86 MB)
- **Container / Format:** MP4 (ISO Base Media)
- **Recorded Video Dimensions:** `720 × 1280 px` (9:16 portrait recording of an iPad landscape screen)
- **Active Experience Canvas Dimensions (estimated):** `16:9` landscape presentation stage (`1280 × 720` canonical reference viewport; cropped screen area in recording ≈ `720 × 405 px`, excluding iPad bezel/Canva chrome and Instagram caption overlay)
- **Duration:** `25.540 s` (video track `25.433 s`, `763` frames)
- **Frame Rate:** `30.000 fps` (`timescale = 15360`, `sample_delta = 512`)
- **Audio Track:** `44,100 Hz`, `25.539 s` (background music + live preview snippet when tapping Play at `00:08–00:12`)
- **Preservation Guarantee:** Original MP4 remains untouched, never modified, and excluded from production builds (`dist/`).

> **Camera / Recording Artifacts Distinguished from UI:**
> The top Instagram reel caption (`"imagine receiving this surprise on your birthday 🥹✨"`), dark iPad bezels, Canva editor chrome, and finger tapping are **recording artifacts**, NOT part of the target web application. Only the interactive 16:9 birthday experience inside the screen is reconstructed.

---

## 2. Timestamped Storyboard

| # | Time Range | Duration | Visual State / Scene | Composition & Layout | Motion, Transitions & User Interaction |
|---|---|---|---|---|---|
| **S1a** | `00:00.0 – 00:00.9` | 0.9s | Opening Gate — Dialog 1 | Full-bleed warm cream backdrop (`#f3f1ea`). Centered retro OS popup window (`~46%` width, thick cocoa-brown outer frame, top-right `_` and `X` square chrome buttons). Inside: pixel birthday cake (left) + `"Love, will you\nblow this?"` (right) + equal-width `[ Yes ]` and `[ No ]` retro buttons (bottom). | User clicks **`No`** (`~00:00.9`), spawning Dialog 2 stacked down-right. |
| **S1b** | `00:00.9 – 00:02.1` | 1.2s | Opening Gate — Dialog 2 | Dialog 1 remains behind; Dialog 2 cascades offset `+22px X, +22px Y` on top. Text changes to `"OOOPS ERROR!\nTry it, please."`; buttons change to `[ Start ]` and `[ Ignore ]`. | Instant/snappy OS popup stack entrance (`scale 0.96→1`, `opacity 0→1`, `160ms`). User clicks **`Ignore`** (`~00:02.0`). |
| **S1c** | `00:02.1 – 00:03.7` | 1.6s | Opening Gate — Dialog 3 | 3 cascading retro windows visible. Dialog 3 offset further `+22px X, +22px Y`. Text: `"Are you sure about that?\nGive me a chance."`. Left button **`[ Ok ]`** grows wide and prominent (`~44%` inner width); right button shrinks to a tiny muted micro-rectangle (`~28px × 10px`). | User clicks **`Ok`** (`~00:03.6`), triggering cross-dissolve transition from cream stage into pastel pixel forest. |
| **S2** | `00:03.7 – 00:05.6` | 1.9s | Welcome Hero (`happy birthday, bubby!`) | Full-bleed **pastel pixel-art forest** background (cyan-blue sky, fluffy pink clouds, lavender hills, teal/emerald/pink/lavender pixel pine trees, meadow). Center stack of 3 slightly tilted white paper sticker cards with thin inner hairline frames: `happy` (sky blue, `-2.5°`), `birthday,` (orchid pink, `+3.5°`), `bubby!` (olive green, `-1.5°`). | Sequential staggered blur-to-sharp reveal (`blur(14px)→0px`, `opacity 0→1`, `scale 0.95→1`, `~420ms` each, `~260ms` stagger). User taps anywhere / sticker stack (`~00:05.5`) to advance to Hub. |
| **S3** | `00:05.6 – 00:06.8` | 1.2s | Main Desktop Hub (4 Pixel Icons) | Same pastel pixel forest backdrop. Four large crisp pixel-art icons aligned in a centered horizontal row: (1) Vinyl Record, (2) Retro Camera, (3) Pink Open Envelope, (4) Blue `?` Block. | Playful curved swoop/tumble entrance from outer edges into centered 4-column row (`~550ms`, springy deceleration). User clicks **Vinyl Record** (`~00:06.8`). |
| **M1** | `00:06.8 – 00:12.8` | 6.0s | Modal 1 — Music Player & Spinning Vinyl | Large rounded pastel-cream OS window (`~86%` width × `~80%` height, `border-radius: 16px`, top-right `_` and `X` buttons, thin inner inset frame). Two-column split: left = dark-green Spotify-style playlist card (`"You're beautiful"` by `rojemochanmacabanti`, 2×2 album cover art, controls, 3 tracks); right = lighter cream rounded square tile containing a large pixel-art vinyl record. | Modal fades/scales in (`300ms`). Vinyl enters with rapid spin-up easing into smooth continuous clockwise rotation (`4.5s/rev`). Clicking **Play** (`00:08.0`) starts audio playback, switches button to Pause (`||`), highlights active track with animated equalizer. Clicking `X` (`00:12.7`) closes modal back to Hub. |
| **S3→M2** | `00:12.8 – 00:13.6` | 0.8s | Return to Hub → Open Camera | Hub icons swoop back into place. User clicks **Retro Camera** icon (`~00:13.5`). | Consistent hub icon entrance choreography. |
| **M2** | `00:13.6 – 00:15.7` | 2.1s | Modal 2 — Photo Scrapbook (`your Seasons`) | Same cream OS modal window. Top-right title: `"your"` stacked cleanly over `"Seasons"` in thin rounded geometric sans. Asymmetric scrapbook grid of **7 photos**, each framed in a white **perforated postage-stamp border** with soft shadow (1 tall left portrait, 2 mid-left landscapes, 2 mid-right mixed, 2 far-right mixed). Bottom-left lowercase mono caption: `"cheers to every"` / `"    version of you"`. | Title appears first; all 7 postage-stamp photos stagger-reveal with blur-to-sharp + gentle opacity fade (`~450ms` each, `90ms` stagger). User clicks `X` (`00:15.6`). |
| **S3→M3** | `00:15.7 – 00:16.7` | 1.0s | Return to Hub → Open Envelope | Hub icons swoop back in. User clicks **Pink Open Envelope** icon (`~00:16.6`). | Consistent hub icon entrance choreography. |
| **M3** | `00:16.7 – 00:19.6` | 2.9s | Modal 3 — Birthday Letter & Pixel Bouquet | Same cream OS modal window with thin inset inner frame. Top-left lowercase monospace letter text begins typing `"to my special one,"`. Right side features a vibrant **pixel-art pink rose bouquet** wrapped in tan kraft paper with a hot-pink ribbon bow. | Character-by-character typewriter effect (`~65ms/char`) with subtle blinking cursor; bouquet gently sways (`±2deg`, `4s` ease-in-out loop). Clicking `X` (`00:19.5`) returns to Hub. |
| **S3→M4** | `00:19.6 – 00:20.8` | 1.2s | Return to Hub → Open `?` Block | Hub icons swoop back in. User clicks **Blue `?` Block** (`~00:20.7`). | Consistent hub icon entrance choreography; `?` block has subtle playful hover/idle float. |
| **M4** | `00:20.8 – 00:23.2` | 2.4s | Modal 4 — Portrait, Hat, Cake & Compliments | Same cream OS modal window. Center-right circular portrait photo topped with tilted yellow confetti **pixel party hat** (`+32deg`), **pixel birthday cake** overlapping bottom-left edge of circle, **8 colorful pixel stars** scattered around, and **9 lowercase monospace compliments** arranged in left (4) & right (5) arcs: `kind`, `gentle`, `hardworking`, `humble` | `caring`, `adorable`, `supportive`, `patient`, `creative`. | Portrait scales/fades in first (`350ms`), followed by hat & cake pop-in (`spring`), then staggered stars & 9 compliments popping/fading in (`60ms` stagger). Clicking `X` (`00:23.1`) transitions to Finale. |
| **S4** | `00:23.2 – 00:25.5` | 2.3s | Finale — Return to Birthday Greeting | Warm soft cream-white glow dissolve out of Modal 4 into open pastel forest, then the 3 tilted sticker cards (`happy` / `birthday,` / `bubby!`) blur-reveal back into place. | Smooth dissolve (`400ms`) + sequential card reveal (`happy` → `birthday,` → `bubby!`). Clicking again returns to Hub (or replay gate) for continuous exploration. |

---

## 3. Complete Section Inventory

1. **Opening Gate (`OpeningGate`):** Interactive 3-step cascading retro OS error dialog (`Yes`/`No` → `Start`/`Ignore` → giant `Ok`/tiny `no`). Clicking `Yes`, `Start`, or `Ok` enters the birthday world directly.
2. **Welcome / Finale Title Screen (`HeroGreeting`):** Full-bleed pastel pixel forest backdrop + 3 tilted paper sticker cards (`happy` / `birthday,` / `bubby!`) with sequential blur-to-sharp entrance.
3. **Interactive Hub (`DesktopHub`):** Full-bleed pastel pixel forest backdrop + 4 large clickable pixel-art icons (Vinyl, Camera, Envelope, `?` Block) with swoop/tumble entrance and responsive hover/focus states.
4. **Music Modal (`MusicModal`):** Retro pastel OS window containing Spotify-styled `"You're beautiful"` playlist player (with live Web Audio synth playback + track switching + progress + equalizer) and right-hand spinning pixel vinyl record.
5. **Seasons Gallery Modal (`SeasonsModal`):** Retro pastel OS window containing `"your Seasons"` header, 7 scalloped postage-stamp framed photos in the exact asymmetric scrapbook grid, and `"cheers to every / version of you"` caption.
6. **Love Letter Modal (`LetterModal`):** Retro pastel OS window with typewriter-animated birthday note (`"to my special one, ..."`), subtle replay/skip typing controls for usability, and gently swaying pixel-art flower bouquet on the right.
7. **Portrait & Compliments Modal (`SurpriseModal`):** Retro pastel OS window featuring circular portrait, tilted pixel party hat, pixel cake, 8 colorful twinkling pixel stars, and 9 arced personality compliments.

---

## 4. Visual Design System Specification

### Color Palette (Verified from Cropped Reference Frames)

| Token | Hex | Usage | Confidence |
|---|---|---|---|
| `--bg-cream-stage` | `#f3f1ea` | Opening gate canvas backdrop | High (Direct) |
| `--window-brown-border` | `#5e3c2c` | Opening dialog thick outer frame & titlebar | High (Direct) |
| `--window-brown-dark` | `#3d251b` | Retro dialog inner outline & pixel stroke | High (Direct) |
| `--window-surface` | `#f1eee6` | Dialog & modal cream fill | High (Direct) |
| `--window-inner-card` | `#f6f4ee` | Vinyl inner tile / elevated card | High (Direct) |
| `--window-hairline` | `#6e6a63` | Thin inset viewport border inside modals | High (Direct) |
| `--chrome-btn-bg` | `#d8d4cc` | Square `_` and `X` retro chrome buttons | High (Direct) |
| `--chrome-btn-border` | `#524d47` | Chrome button border | High (Direct) |
| `--text-ink` | `#3a2d28` | Primary monospace text & headings | High (Direct) |
| `--text-muted` | `#6f625c` | Disabled tiny button & secondary metadata | High (Direct) |
| `--sticker-paper` | `#f4f3ef` | Hero tilted card paper fill | High (Direct) |
| `--sticker-border` | `#d8dade` | Inner hairline border on sticker cards | High (Direct) |
| `--sticker-blue` | `#4ab3df` | `"happy"` display typography | High (Direct) |
| `--sticker-pink` | `#c882bd` | `"birthday,"` display typography | High (Direct) |
| `--sticker-olive` | `#6a7e3a` | `"bubby!"` display typography | High (Direct) |
| `--spotify-green-top` | `#166822` | Music card top gradient | High (Direct) |
| `--spotify-green-bottom` | `#0f4a17` | Music card bottom gradient | High (Direct) |
| `--spotify-list-bg` | `#0c3c13` | Tracklist darker green base | High (Direct) |
| `--sky-top` | `#74cfee` | Pixel forest sky gradient top | High (Direct) |
| `--sky-mid` | `#a9e4f8` | Pixel forest sky gradient mid | High (Direct) |
| `--cloud-pink` | `#f3c0e3` | Fluffy pastel pink clouds | High (Direct) |
| `--cloud-lavender` | `#dfbae6` | Cloud shadow layers | High (Direct) |
| `--tree-teal-dark` | `#185d63` | Pixel pine tree dark shade | High (Direct) |
| `--tree-teal-mid` | `#2b9485` | Pixel pine tree mid shade | High (Direct) |
| `--tree-mint` | `#78d29c` | Pixel pine tree highlight | High (Direct) |
| `--tree-pink` | `#ef97c8` | Pastel pink pixel tree | High (Direct) |
| `--tree-purple` | `#997fd6` | Lavender pixel tree | High (Direct) |

### Typography Hierarchy

| Role | Font Family (Bundled Locally) | Weight | Tracking | Reference Match |
|---|---|---|---|---|
| **Hero Sticker Title** | `Inter` (fallback system sans) | `700` | `-0.03em` | `happy` / `birthday,` / `bubby!` |
| **Retro Dialog & Letter & Compliments** | `IBM Plex Mono` | `400` | `0.01em` | `Love, will you blow this?`, `to my special one,`, `cheers to every version of you`, 9 compliments |
| **Gallery Display Title** | `Quicksand` | `400 / 500` | `0.04em` | `your Seasons` |
| **Spotify Player Card** | `Inter` | `400 / 600 / 700` | `-0.01em` | `You're beautiful`, track titles, durations |

### Layout & Proportions (16:9 Canonical Viewport `1280 × 720`)
- **Stage:** Full viewport (`100vw × 100dvh`), overflow hidden on desktop experience canvas; responsive scrolling fallback on very small/short mobile screens.
- **Opening Dialog:** Width `clamp(300px, 44vw, 560px)`, aspect `~1.65:1`, border `8px solid #5e3c2c` + `22px` top bar, cascade offset `+24px` X/Y per error step.
- **Retro Pastel Modal (M1–M4):** Width `min(92vw, 1080px)`, height `min(84dvh, 570px)`, `border-radius: 18px`, outer cream padding `16px` (`34px` top for `_` / `X` chrome), inner thin hairline border `1px solid #6e6a63`.
- **Hub Icons:** 4 equal slots centered horizontally (`gap: clamp(16px, 4vw, 56px)`), each icon `clamp(72px, 11.5vw, 148px)` square with pixel-crisp rendering.

---

## 5. Asset Inventory

| Asset | Source Method | Location |
|---|---|---|
| Pastel Pixel Forest Backdrop | High-fidelity custom pixel-grid SVG/Canvas scene | `src/components/PastelForestBg.tsx` |
| Pixel Birthday Cake (w/ flickering candle) | Crisp pixel-art SVG (`shape-rendering="crispEdges"`) | `src/components/pixels/PixelCake.tsx` |
| Pixel Vinyl Record (hub + modal turntable) | Crisp pixel-art SVG | `src/components/pixels/PixelVinyl.tsx` |
| Pixel Retro Camera | Crisp pixel-art SVG | `src/components/pixels/PixelCamera.tsx` |
| Pixel Open Pink Envelope | Crisp pixel-art SVG | `src/components/pixels/PixelEnvelope.tsx` |
| Pixel Blue `?` Mystery Block | Crisp pixel-art SVG | `src/components/pixels/PixelQuestionBlock.tsx` |
| Pixel Flower Bouquet | Crisp pixel-art SVG | `src/components/pixels/PixelBouquet.tsx` |
| Pixel Yellow Confetti Party Hat | Crisp pixel-art SVG | `src/components/pixels/PixelPartyHat.tsx` |
| 8 Colorful Twinkling Pixel Stars | Crisp pixel-art SVG | `src/components/pixels/PixelStar.tsx` |
| 7 Gallery Photos (`your Seasons`) | Extracted cleanly from reference frame `15.1s` | `src/assets/extracted/season-1..7.jpg` |
| Birthday Portrait Photo | Extracted cleanly from reference frame `22.3s` | `src/assets/extracted/portrait-main.jpg` |
| Playlist 2×2 Album Cover Art | Extracted cleanly from reference frame `9.5s` | `src/assets/extracted/album-cover.jpg` |

---

## 6. Animation Inventory

| ID | Target | Trigger | Initial → Final State | Duration / Delay / Easing | Repeat / Exit |
|---|---|---|---|---|---|
| **A1** | Cake candle flame | Always mounted | Slight pixel flicker (`scaleY 0.92↔1.08`, opacity `0.85↔1`) | `450ms`, ease-in-out | Infinite loop |
| **A2** | Cascading Error Popups (2 & 3) | Click `No` / `Ignore` | `scale 0.94, opacity 0, y -8px` → `scale 1, opacity 1, y 0` | `180ms`, `cubic-bezier(0.22,1,0.36,1)` | One-time stack |
| **A3** | Stage 1 → Forest transition | Click `Yes`/`Start`/`Ok` | Cream stage `opacity 1→0` while Forest reveals `opacity 0→1` | `450ms`, ease-out | Cross-dissolve |
| **A4** | Sticker cards (`happy`, `birthday,`, `bubby!`) | Enter Hero / Finale | `opacity 0, filter: blur(14px), scale 0.95` → `opacity 1, blur(0), scale 1` (preserving tilts `-2.5°`, `+3.5°`, `-1.5°`) | `480ms`, stagger `240ms`, ease-out | One-time; exit fade `250ms` |
| **A5** | 4 Hub Pixel Icons | Enter Hub (initial & after modal close) | Swoop in from outer corners with rotation (`Vinyl` top-left `-24°`, `Camera` upper-left `+12°`, `Envelope` upper-right `+10°`, `?` right `+15°`) → aligned row `0°` | `580ms`, stagger `70ms`, spring (`stiffness: 180, damping: 18`) | Replays cleanly on return to Hub; gentle hover lift (`-6px, scale 1.06`) |
| **A6** | Modal Windows (M1–M4) | Click any Hub icon | `opacity 0, scale 0.95, y 12px` → `opacity 1, scale 1, y 0` | `280ms`, `cubic-bezier(0.22,1,0.36,1)` | Exit `opacity 0, scale 0.97` (`200ms`) |
| **A7** | Modal 1 Pixel Vinyl | Modal 1 open & audio play | Rapid spin-up burst on mount → continuous `360°` rotation while playing (`4.5s/rev` linear); smooth deceleration when paused | Continuous while playing | Loops while playing |
| **A8** | Modal 2 Postage-Stamp Photos (×7) | Modal 2 open | `opacity 0, filter: blur(10px), scale 0.96` → `opacity 1, blur(0), scale 1` | `460ms`, stagger `90ms` | One-time on open |
| **A9** | Modal 3 Letter Typewriter | Modal 3 open | Character-by-character reveal starting immediately with `"to my special one,"` + gentle continuation | `65ms/char` + blinking caret | One-time on open (click text to finish instantly) |
| **A10** | Modal 3 Flower Bouquet | Modal 3 open | Gentle sway `rotate(-2deg ↔ 2deg)` + entrance `opacity 0→1, scale 0.92→1` | Entrance `400ms`; sway `4.2s` ease-in-out | Infinite gentle sway |
| **A11** | Modal 4 Portrait, Hat, Cake, Stars, 9 Words | Modal 4 open | Portrait fades/scales in (`0ms`) → Hat & Cake spring-pop (`180ms`) → 8 Stars & 9 Compliments stagger-pop (`60ms` each); stars twinkle subtly | `400ms` + staggered `60ms` | Stars twinkle infinitely |
| **A12** | Modal 4 → Finale Dissolve | Close Modal 4 after visiting (or click Finale trigger) | Warm cream-white radial glow bloom (`opacity 0→0.75→0`, `550ms`) revealing open forest → A4 replays `happy birthday, bubby!` | `550ms` + A4 sequence | Smooth emotional finale |

---

## 7. Interaction Inventory

- **Opening Gate:** `Yes` / `Start` / `Ok` enters Hero Greeting; `No` spawns Dialog 2; `Ignore` spawns Dialog 3; tiny disabled-style `no` in Dialog 3 playfully nudges/shakes and hints toward `Ok`; window `X` / `_` on Dialog 1–2 also behaves playfully (advances stack or nudges).
- **Hero Greeting (`happy birthday, bubby!`):** Clicking anywhere on the sticker cards / prompt (or pressing `Enter`/`Space`) enters the 4-icon Desktop Hub.
- **Desktop Hub:** Clicking any of the 4 pixel icons opens its corresponding modal; keyboard `Tab` + `Enter`/`Space` supported; subtle non-intrusive bottom pill lets user jump back to Greeting/Opening if desired without cluttering the clean reference canvas.
- **Music Modal:** Play/Pause button toggles synthesized warm music-box/piano melody for the selected track, toggles Play/Pause icon & animated equalizer, and controls vinyl rotation; Next (`>|`), Prev (`|<`), and clicking any of the 3 tracks switches songs immediately; `X` / `Escape` closes modal back to Hub.
- **Gallery Modal (`your Seasons`):** All 7 postage-stamp photos interactive (subtle hover tilt/elevation + optional click-to-inspect lightbox); `X` / `Escape` closes back to Hub.
- **Letter Modal:** Auto-types `"to my special one,"` matching video timing (`00:17–00:19`), then continues smoothly into a warm, concise birthday message so staying on the modal feels complete; clicking the letter area toggles full-text reveal/replay; `X` / `Escape` closes back to Hub.
- **Surprise Portrait Modal (`?`):** Displays portrait, party hat, cake, stars, and 9 compliments; closing Modal 4 (`X` / `Escape`) triggers the reference's **Finale glow transition back to `happy birthday, bubby!`** (exactly as seen at `00:23–00:24`!).

---

## 8. Confidence Levels & Assumptions

- **High Confidence (Directly Observable):** All 3 dialog texts and button labels (`Yes`/`No`, `Start`/`Ignore`, `Ok`/tiny button), sticker colors (`#4ab3df`, `#c882bd`, `#6a7e3a`) and wording (`happy birthday, bubby!`), 4 pixel icon designs and row order, Spotify playlist metadata (`You're beautiful`, `rojemochanmacabanti`, 3 visible tracks & durations), `"your Seasons"` header + 7 postage-stamp photos + `"cheers to every version of you"`, `"to my special one,"` + pink pixel rose bouquet, portrait + yellow party hat + cake + 8 stars + all 9 exact compliment words, and the finale return to `"happy birthday, bubby!"`.
- **Estimated / Inferred:**
  - The private continuation of the letter after `"to my special one,"` is not shown because the video closes the modal at `00:19.5` — we preserve the exact `"to my special one,"` opening timing (`00:17–00:19`) and follow it after a natural pause with a brief, heartfelt, lowercase-monospace birthday note matching the tone of the rest of the project.
  - Because live Spotify iframe playback requires external network/Spotify auth and is blocked in offline/sandboxed environments, we reconstruct the exact Spotify embed visual UI locally paired with a deterministic Web Audio API melody synthesizer (zero failed network requests, instant audio feedback on Play).
  - Mobile portrait layout (`375px`) is not shown in the landscape iPad recording; we implement a faithful responsive adaptation (2×2 icon grid on narrow mobile, vertically stacked Music/Gallery/Portrait modals with zero horizontal overflow).

---

## 9. Prioritized Implementation Checklist

1. [ ] Scaffold Vite + React 19 + TypeScript + Framer Motion + local `@fontsource` fonts (`Inter`, `IBM Plex Mono`, `Quicksand`).
2. [ ] Extract the 9 reference photo/cover crops cleanly from scratch reference frames into `src/assets/extracted/`.
3. [ ] Build centralized design tokens (`src/styles/tokens.css`, `src/styles/global.css`).
4. [ ] Build all crisp pixel-art SVG sprites (`PixelCake`, `PixelVinyl`, `PixelCamera`, `PixelEnvelope`, `PixelQuestionBlock`, `PixelBouquet`, `PixelPartyHat`, `PixelStar`) and the full pastel pixel-art forest background (`PastelForestBg`).
5. [ ] Implement `RetroWindow` shared window chrome (`_`, `X`, inner hairline frame) and `OpeningGate` (3-step cascading error dialogs).
6. [ ] Implement `HeroGreeting` (`happy / birthday, / bubby!` sticker cards + sequential blur reveal) and `DesktopHub` (4 icons with swoop/tumble entrance).
7. [ ] Implement all 4 interactive modals: `MusicModal` (with Web Audio synth + spinning vinyl), `SeasonsModal` (7 postage-stamp photos + stagger blur reveal), `LetterModal` (typewriter + swaying bouquet), `SurpriseModal` (portrait + hat + cake + stars + 9 compliments + finale dissolve).
8. [ ] Ensure WCAG 2.2 AA accessibility (`aria-live`, keyboard nav, `Escape` close, `prefers-reduced-motion`) and full desktop/tablet/mobile responsiveness.
9. [ ] Run visual fidelity comparison loop (capture screenshots at matching states vs reference frames, inspect, refine mismatches).
10. [ ] Run full QA (`tsc --noEmit`, `npm run build`, console/network/overflow checks) and produce final documentation.
