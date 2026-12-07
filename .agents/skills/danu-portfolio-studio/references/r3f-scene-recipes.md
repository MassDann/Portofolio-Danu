# R3F Persistent Scene Recipes (`portofolio-danu`)

Reference guide for the persistent Three.js / React Three Fiber v9 GLSL stage (`src/components/canvas/PersistentShapeStage.tsx`).

## 1. Procedural Organic Tubes & Custom GLSL Shader

The stage renders five chunky rounded tubes + orb (`sWave`, `orb`, `uArchWide`, `cArc`, `uLoopDeep`) built from `THREE.CatmullRomCurve3`, `THREE.TubeGeometry`, and matching endcap `SphereGeometry` meshes.

- **Vertex Shader**: Applies gentle sinusoidal Y-axis twist wobble (`uTime`, `uOffset`, `uWobble = 0.22`) while rotating surface normals consistently.
- **Fragment Shader**: Computes view-space matcap UV (`mUv`), mixes two gradient stops (`uColor1`, `uColor2`), and adds a sharp specular pinprick highlight (`0.0029 / max(distance(1.0 - mUv, vec2(0.34, 0.34)), 0.0065)`) plus soft sheen.
- **Theme Adaptation**:
  - Light Mode: Five pastel neon gradients (lime-mint, mint-blush, peach-lime, periwinkle-rose, aqua-sky).
  - Dark Mode: Smoothly lerps to liquid-obsidian graphite (`#1f1f27` to `#2f2f3a`) with `uGlossBoost = 1.15`.

## 2. Formation & Blur Map (`src/lib/scene-presets.ts`)

| State / Route | Blur | Opacity | Spatial Behavior |
| :--- | :--- | :--- | :--- |
| `/` (Home) | `0px` | `1.0` | Perimeter framing across 4 corners + top-center |
| `/` Hover Full Name / Nickname | `0px` | `1.0` | Shapes converge left-center to assemble `dr` / `d` monogram |
| `Menu` Open | `0px` | `1.0` | Tight artistic vertical cluster along left third behind `01`-`04` |
| `/work` | `48px` | `0.92` | Dreamy diagonal mint-lime glow behind the right project list |
| `/work/[slug]` | `54px` | `0.68` | Ambient blurred aura tinted with active project `accentHex` |
| `/about` | `48px` | `0.90` | Soft mint orb + aqua-sky U-loop behind left biography column |
| `/contact` | `50px` | `0.90` | Warm peach-yellow + periwinkle diagonal glow behind contact split |

## 3. React 19 & GPU Hygiene

- Access `ShaderMaterial.uniforms` through `groupRef.current.children[0].material` inside `useFrame` (never mutate a `useMemo` value directly) to keep React Compiler / ESLint `react-hooks/immutability` clean.
- Always dispose custom geometries and `ShaderMaterial` in a cleanup `useEffect`.
- Clamp `delta` (`Math.min(delta, 0.05)`) and freeze wobble/parallax when `prefersReducedMotion` is active.
