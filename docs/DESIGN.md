# Design Direction Contract (`portofolio-danu`)

## Authority and Scope

Visual and interaction design contract for **Mochamad Danu Rizkyarto's** portfolio (`portofolio-danu`), refined directly from live inspection of `https://itssharl.ee/` per explicit owner approval and tailored to Danu's identity.

- **Compliance Floor**: WCAG 2.2 AA (`#606887` on `#f3f2f9` = `5.04:1`; `#f3f2f9` on `#2b2b33` = `12.8:1`; `#aab2d1` on `#2b2b33` = `6.7:1`), visible `:focus-visible` rings, keyboard navigation, `>= 44x44px` hit areas, and `prefers-reduced-motion` + non-WebGL fallbacks.

## Previous Directions (Anti-Repeat Blocklist)

1. **Modern Premium Bento-Box / Cinematic Dashboard** (`#0A0A0A` obsidian cards + `#F59E0B` amber glow).
2. **Warm Porcelain Constructivist Primitives** (`#F6F4EF` cream canvas + matte geometric toys — retired after owner feedback requested closer fidelity to `itssharl.ee`).

## Chosen Visual & Interaction Architecture

### 1. Dual Theme & Tactile Print-Grain Atmosphere
- **Light Mode (`data-theme="light"`)**: Soft lavender off-white `#f3f2f9`, slate-indigo ink `#606887`, mint selection `#78ffd1`, header/cursor `mix-blend-mode: multiply`, animated risograph film grain overlay (`opacity: 0.22`).
- **Dark Mode (`data-theme="dark"`)**: Deep slate charcoal `#2b2b33`, cool off-white ink `#f3f2f9`, periwinkle hero display accent `#aab2d1`, header/cursor `mix-blend-mode: difference`, film grain (`opacity: 0.16`).

### 2. Custom GLSL Glossy Organic Tubes (`PersistentShapeStage.tsx`)
- Five procedural chunky rounded tubes + orb (`sWave`, `orb`, `uArchWide`, `cArc`, `uLoopDeep`) rendered via a single persistent `<Canvas>` with custom vertex twist-wobble and fragment matcap gradient + wet specular pinprick gleam (`0.0029 / distance(1.0 - mUv, vec2(0.34, 0.34))`).
- **Light Mode**: 5 pastel neon gradients (lime-mint, mint-blush, peach-lime, periwinkle-rose, aqua-sky).
- **Dark Mode**: Liquid-obsidian graphite (`#1f1f27` to `#2f2f3a`) with razor-sharp specular white gleams.
- **Route & Hover Choreography**:
  - `/`: Crisp (`blur: 0px`) framing all 4 corners + top-center. Hovering `MOCHAMAD DANU RIZKYARTO` or `DANU` flies the 5 tubes together on the left-center to form Danu's monogram (`dr` / `d`).
  - `Menu` open: Transparent overlay (no opaque wall); the 5 crisp tubes cluster along the left third beside `01`..`04`.
  - `/work`, `/work/[slug]`, `/about`, `/contact`: Canvas transitions smoothly to `blur(48px)` creating a soft pastel aurora glow behind clean, borderless typography.

### 3. Extended Variable Typography (`@fontsource-variable/archivo` + `jetbrains-mono`)
- **Wide Display & Headings**: `Archivo Variable` with `"wght" 800, "wdth" 125`.
- **Menu Hover Micro-Interaction**: `72px` uppercase menu links smoothly condense `"wdth" 125` to `"wdth" 100` over `400ms`.
- **Home Hero Treatment**: Outlined hollow stroke prefix (`color: transparent; -webkit-text-stroke: 1.75px`) paired with solid wide name + animated wavy baseline underline.
- **No boxed cards, no pill chrome**: All layouts rely on `2px` horizontal rules, generous whitespace, and signature single/dual `48px` corner radii (`rounded-tr-[48px]` on Work preview, `rounded-b-[48px]` on Case Study hero, `rounded-bl-[48px]` on About top-right panel).

### 4. Custom Reticle Cursor (`CustomCursor.tsx`)
- Fine-pointer desktop only (disabled on touch and `prefers-reduced-motion`): `24x24px` hollow ring + `4x4px` center dot expanding into a `48px` solid multiply/difference disc over interactive elements.
