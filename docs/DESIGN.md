# Design Direction Contract (`portofolio-danu`)

## Authority and Scope

Visual and interaction design contract for **Mochamad Danu Rizkyarto's** portfolio (`portofolio-danu`), refined directly from live inspection of `https://itssharl.ee/` per explicit owner approval and tailored to Danu's identity.

- **Compliance Floor**: WCAG 2.2 AA (`#334139` on `#f0f2ec` = `10.2:1`; `#f0f2ec` on `#1e2420` = `13.8:1`; `#a8bfb0` on `#1e2420` = `7.9:1`), visible `:focus-visible` rings, keyboard navigation, `>= 44x44px` hit areas, and `prefers-reduced-motion` + non-WebGL fallbacks.

## Previous Directions (Anti-Repeat Blocklist)

1. **Modern Premium Bento-Box / Cinematic Dashboard** (`#0A0A0A` obsidian cards + `#F59E0B` amber glow).
2. **Warm Porcelain Constructivist Primitives** (`#F6F4EF` cream canvas + matte geometric toys).
3. **Lavender-Indigo Clone Palette** (`#f3f2f9` / `#606887` rainbow pastel — replaced by Danu's signature Matcha Porcelain & Olive Graphite identity).

## Chosen Visual & Interaction Architecture

### 1. Dual Theme (Matcha Porcelain & Olive Graphite) + Film Grain
- **Light Mode (`data-theme="light"`)**: Warm matcha porcelain `#f0f2ec`, deep forest graphite ink `#334139`, yuzu citron selection `#e4f28a`, header/cursor `mix-blend-mode: multiply`, animated risograph film grain overlay (`opacity: 0.22`).
- **Dark Mode (`data-theme="dark"`)**: Deep moss charcoal `#1e2420`, porcelain ink `#f0f2ec`, sage mist hero display accent `#a8bfb0`, header/cursor `mix-blend-mode: difference`, film grain (`opacity: 0.16`).

### 2. Custom GLSL Glossy Organic Tubes — Physical `DR` / `dr.` Assembly (`PersistentShapeStage.tsx`)
- Five seamless C1-continuous modular rounded tubes (`dStem`, `rLeg`, `rBowl`, `dBowl`, `rStem`) rendered via one persistent `<Canvas>`.
- **Light Mode**: Matcha Porcelain glaze gradients (Eucalyptus-Mint `#86be9e -> #c9ebd8`, Sand-Oat `#decbb0 -> #f3e9d8`, Persimmon-Coral `#ec8a68 -> #f7c5b0`, Yuzu-Lime `#e3e87d -> #f3f6be`, Mist-Slate `#94a8b8 -> #d3dfe8`).
- **Dark Mode**: Deep Moss Obsidian (`#181e1a` to `#29332c`) with razor-sharp specular white gleams.
- **Route & Hover Choreography (Zero Pop-In, Elastic Spring Sweep)**:
  - `/`: All 5 pieces float organically around the 4 corners + top center (`blur: 0px`) framing `DANU RIZKYARTO` / `DANU` (while full legal name `Mochamad Danu Rizkyarto` appears on `/about`). Hovering either name triggers a staggered elastic-spring magnetic sweep with subtle 3D flip and orbital Z-arc that locks all 5 floating bubbles cleanly into bold capital **`DR`**.
  - `Menu` open: Transparent overlay (no opaque wall); the 5 crisp tubes cluster along the left third beside `01`..`04`.
  - `/work`, `/work/[slug]`, `/about`, `/contact`: Canvas transitions smoothly to `blur(48px)` creating a soft pastel aurora glow behind clean, borderless typography.

### 3. Extended Variable Typography (`@fontsource-variable/archivo` + `jetbrains-mono`)
- **Wide Display & Headings**: `Archivo Variable` with `"wght" 800, "wdth" 125`.
- **Menu Hover Micro-Interaction**: `72px` uppercase menu links smoothly condense `"wdth" 125` to `"wdth" 100` over `400ms`.
- **Home Hero Treatment**: Outlined hollow stroke prefix (`color: transparent; -webkit-text-stroke: 1.75px`) paired with solid wide name + animated wavy baseline underline.
- **No boxed cards, no pill chrome**: All layouts rely on `2px` horizontal rules, generous whitespace, and signature single/dual `48px` corner radii (`rounded-tr-[48px]` on Work preview, `rounded-b-[48px]` on Case Study hero, `rounded-bl-[48px]` on About top-right panel).

### 4. Custom Reticle Cursor (`CustomCursor.tsx`)
- Fine-pointer desktop only (disabled on touch and `prefers-reduced-motion`): `24x24px` hollow ring + `4x4px` center dot expanding into a `48px` solid multiply/difference disc over interactive elements.
