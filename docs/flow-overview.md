# Flow Overview

## 1. Initial Load and Preloader Handshake

The site renders semantic HTML immediately from Next.js static prerendering while the overlay curtain displays `"Materializing shapes..."` until either the WebGL stage reports its first rendered frame or the `900ms` fail-safe timer expires.

```mermaid
sequenceDiagram
    participant Browser
    participant RootShell as PortfolioShell
    participant Preloader as PreloaderCurtain
    participant R3F as PersistentShapeStage

    Browser->>RootShell: Load route HTML & hydrate client shell
    RootShell->>Preloader: Show "Materializing shapes..." curtain
    RootShell->>R3F: Mount persistent WebGL Canvas (or fallback if no WebGL)
    alt First WebGL frame rendered within 900ms
        R3F-->>RootShell: onSceneReady() on frame 1
    else Fail-safe timeout (900ms) or Reduced Motion
        RootShell-->>RootShell: Trigger fail-safe ready state
    end
    RootShell->>Preloader: Animate curtain exit & reveal interactive viewport
```

## 2. Route Navigation and 3D Formation Synchronization

Navigating via Next.js `<Link>` or the fullscreen `Menu` overlay updates `usePathname()` without unmounting `PortfolioShell`. The 3D stage reads the active route and smoothly damps every geometric primitive toward its target position, rotation, scale, and studio accent color.

```mermaid
flowchart LR
    NavAction["User clicks Link or Menu item"] --> NextRouter["Next.js App Router updates pathname"]
    NextRouter --> ResolvePreset["resolveSceneFormation(pathname, hoveredProject)"]
    NextRouter --> CloseMenu["Auto-close Menu drawer if open"]
    ResolvePreset --> DampLoop["R3F useFrame damps positions, rotations & accent tint"]
    NextRouter --> PageTransition["Motion fades & staggers incoming route typography"]
```

## 3. Work Index Hover & Case Study Flow

```mermaid
flowchart TD
    EnterWork["User visits /work"] --> RenderList["Render numbered project list (01..0N)"]
    RenderList --> HoverItem["Pointer enters or focuses project row"]
    HoverItem --> UpdateHover["Set activeProjectSlug in PortfolioProvider"]
    UpdateHover --> TintStage["3D stage shifts primary sculpture accent & orbital angle"]
    HoverItem --> ClickItem["User selects project row"]
    ClickItem --> DetailRoute["Navigate to /work/[slug]"]
    DetailRoute --> DeepenStage["3D cluster moves deeper in Z-space for reading contrast"]
```

## 4. Bilingual (`ID` / `EN`) Switching Flow

1. On initial hydration, `PortfolioProvider` defaults to `'id'` (matching `<html lang="id">`) and checks `localStorage.getItem('danu-portfolio-locale')`.
2. Clicking the `ID / EN` button in `EditorialFrame` toggles locale state, updates `document.documentElement.lang`, and persists the selection to `localStorage`.
3. All active route headings, CTAs, biography paragraphs, and project case study fields re-render synchronously from typed dictionaries (`src/content/dictionary.ts` and `src/content/projects.ts`).
