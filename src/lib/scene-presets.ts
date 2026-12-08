export type FormationKey =
  | 'home'
  | 'monogramDr'
  | 'menu'
  | 'work'
  | 'workDetail'
  | 'about'
  | 'contact';

export type OrganicShapeKind =
  | 'dStem'
  | 'rLeg'
  | 'rBowl'
  | 'dBowl'
  | 'rStem';

export interface OrganicShapeTarget {
  id: string;
  kind: OrganicShapeKind;
  position: [number, number, number];
  rotation: [number, number, number];
  scale: number;
  opacity: number;
  lightColors: readonly [string, string];
  darkColors: readonly [string, string];
  wobbleOffset: number;
  floatSpeed: number;
  floatAmplitude: number;
}

export interface ScenePreset {
  key: FormationKey;
  cameraPosition: [number, number, number];
  blurPx: number;
  canvasOpacity: number;
  primaryAccent: string;
  secondaryAccent: string;
  shapes: readonly [
    OrganicShapeTarget,
    OrganicShapeTarget,
    OrganicShapeTarget,
    OrganicShapeTarget,
    OrganicShapeTarget,
  ];
}

// Matcha Porcelain & Olive Graphite ceramic glaze gradients (Light Mode)
export const LIGHT_GRADIENTS = {
  eucalyptusMint: ['#86be9e', '#c9ebd8'] as const,
  sandOat: ['#decbb0', '#f3e9d8'] as const,
  persimmonCoral: ['#ec8a68', '#f7c5b0'] as const,
  yuzuLime: ['#e3e87d', '#f3f6be'] as const,
  mistSlate: ['#94a8b8', '#d3dfe8'] as const,
} as const;

// Deep Moss Obsidian specular vinyl finish (Dark Mode)
export const DARK_OBSIDIAN: readonly [string, string] = ['#181e1a', '#29332c'];

interface ShapeTransform {
  position: [number, number, number];
  rotation: [number, number, number];
  scale: number;
  opacity?: number;
  floatAmplitude?: number;
}

function makeShapes(
  transforms: readonly [
    ShapeTransform,
    ShapeTransform,
    ShapeTransform,
    ShapeTransform,
    ShapeTransform,
  ],
): ScenePreset['shapes'] {
  return [
    {
      id: 'bubble-d-stem',
      kind: 'dStem',
      position: transforms[0].position,
      rotation: transforms[0].rotation,
      scale: transforms[0].scale,
      opacity: transforms[0].opacity ?? 1,
      lightColors: LIGHT_GRADIENTS.eucalyptusMint,
      darkColors: DARK_OBSIDIAN,
      wobbleOffset: 0.72,
      floatSpeed: 0.85,
      floatAmplitude: transforms[0].floatAmplitude ?? 0.12,
    },
    {
      id: 'bubble-r-leg',
      kind: 'rLeg',
      position: transforms[1].position,
      rotation: transforms[1].rotation,
      scale: transforms[1].scale,
      opacity: transforms[1].opacity ?? 1,
      lightColors: LIGHT_GRADIENTS.sandOat,
      darkColors: DARK_OBSIDIAN,
      wobbleOffset: 1.05,
      floatSpeed: 1.0,
      floatAmplitude: transforms[1].floatAmplitude ?? 0.13,
    },
    {
      id: 'bubble-r-bowl',
      kind: 'rBowl',
      position: transforms[2].position,
      rotation: transforms[2].rotation,
      scale: transforms[2].scale,
      opacity: transforms[2].opacity ?? 1,
      lightColors: LIGHT_GRADIENTS.persimmonCoral,
      darkColors: DARK_OBSIDIAN,
      wobbleOffset: 0.64,
      floatSpeed: 0.82,
      floatAmplitude: transforms[2].floatAmplitude ?? 0.12,
    },
    {
      id: 'bubble-d-bowl',
      kind: 'dBowl',
      position: transforms[3].position,
      rotation: transforms[3].rotation,
      scale: transforms[3].scale,
      opacity: transforms[3].opacity ?? 1,
      lightColors: LIGHT_GRADIENTS.yuzuLime,
      darkColors: DARK_OBSIDIAN,
      wobbleOffset: 0.82,
      floatSpeed: 0.78,
      floatAmplitude: transforms[3].floatAmplitude ?? 0.12,
    },
    {
      id: 'bubble-r-stem',
      kind: 'rStem',
      position: transforms[4].position,
      rotation: transforms[4].rotation,
      scale: transforms[4].scale,
      opacity: transforms[4].opacity ?? 1,
      lightColors: LIGHT_GRADIENTS.mistSlate,
      darkColors: DARK_OBSIDIAN,
      wobbleOffset: 0.68,
      floatSpeed: 0.9,
      floatAmplitude: transforms[4].floatAmplitude ?? 0.13,
    },
  ];
}

const PRESETS: Record<FormationKey, ScenePreset> = {
  // Default Home: the 5 exact pieces of DR float organically around all 4 corners + top center
  home: {
    key: 'home',
    cameraPosition: [0, 0, 8.6],
    blurPx: 0,
    canvasOpacity: 1,
    primaryAccent: '#86be9e',
    secondaryAccent: '#ec8a68',
    shapes: makeShapes([
      // Top-left eucalyptus vertical/diagonal pill rod
      { position: [-4.85, 2.75, 0.2], rotation: [0.12, 0.18, -0.68], scale: 1.42 },
      // Top-center warm sand plump rounded capsule pebble
      { position: [0.0, 3.25, -0.2], rotation: [0.14, 0.22, 1.48], scale: 1.38 },
      // Top-right persimmon glossy arch
      { position: [4.65, 2.38, 0.12], rotation: [0.16, -0.26, -2.35], scale: 1.65 },
      // Bottom-left yuzu sweeping semicircle bowl
      { position: [-4.32, -2.68, 0.2], rotation: [-0.12, 0.2, 1.18], scale: 1.35 },
      // Bottom-right mist-slate chunky rod
      { position: [4.42, -2.55, 0.25], rotation: [0.14, -0.22, 0.52], scale: 1.4 },
    ]),
  },
  // Hovering "DANU RIZKYARTO" or "DANU" -> all 5 bubbles magnetically swoop & lock into BOLD "DR"
  monogramDr: {
    key: 'monogramDr',
    cameraPosition: [0, 0, 8.6],
    blurPx: 0,
    canvasOpacity: 1,
    primaryAccent: '#86be9e',
    secondaryAccent: '#ec8a68',
    shapes: makeShapes([
      // D: left vertical stem
      { position: [-3.78, 0.0, 0.35], rotation: [0, 0, 0], scale: 0.94, floatAmplitude: 0.035 },
      // R: diagonal kicked leg (bottom-right of R)
      { position: [-1.12, -0.45, 0.44], rotation: [0, 0, 0.54], scale: 0.94, floatAmplitude: 0.035 },
      // R: upper semicircular bowl
      { position: [-1.6, 0.44, 0.4], rotation: [0, 0, 0], scale: 0.94, floatAmplitude: 0.035 },
      // D: right semicircular bowl
      { position: [-3.75, 0.0, 0.4], rotation: [0, 0, 0], scale: 0.94, floatAmplitude: 0.035 },
      // R: left vertical stem
      { position: [-1.62, 0.0, 0.35], rotation: [0, 0, 0], scale: 0.94, floatAmplitude: 0.035 },
    ]),
  },
  // Menu open -> refined left-third cluster behind 01-04
  menu: {
    key: 'menu',
    cameraPosition: [0, 0, 8.6],
    blurPx: 0,
    canvasOpacity: 1,
    primaryAccent: '#86be9e',
    secondaryAccent: '#94a8b8',
    shapes: makeShapes([
      { position: [-4.55, 1.85, 0.2], rotation: [0.08, 0.18, 0.55], scale: 0.88 },
      { position: [-3.48, 1.12, 0.42], rotation: [0.1, 0.15, 0.9], scale: 0.62 },
      { position: [-5.05, -0.42, 0.18], rotation: [0.12, 0.2, 1.6], scale: 0.96 },
      { position: [-3.85, -2.25, 0.28], rotation: [-0.08, 0.15, 1.4], scale: 0.82 },
      { position: [-3.35, -0.18, 0.12], rotation: [0.06, -0.16, -0.42], scale: 0.86 },
    ]),
  },
  // /work -> ONLY the eucalyptus-mint shape glows diagonally behind the right project list
  work: {
    key: 'work',
    cameraPosition: [0, 0, 8.6],
    blurPx: 52,
    canvasOpacity: 0.92,
    primaryAccent: '#86be9e',
    secondaryAccent: '#e3e87d',
    shapes: makeShapes([
      { position: [2.55, 0.55, -0.4], rotation: [0.08, 0.16, 0.78], scale: 2.35, opacity: 1 },
      { position: [4.2, 2.2, -1.2], rotation: [0, 0, 0], scale: 1.0, opacity: 0 },
      { position: [6.0, -2.4, -2.0], rotation: [0.2, -0.2, -0.4], scale: 1.0, opacity: 0 },
      { position: [-6.0, 2.8, -2.0], rotation: [0, 0.2, 0.6], scale: 1.0, opacity: 0 },
      { position: [2.2, -1.8, -0.8], rotation: [0.1, -0.2, 0.45], scale: 1.2, opacity: 0 },
    ]),
  },
  // /work/[slug] -> focused soft aura tinted with active project accent
  workDetail: {
    key: 'workDetail',
    cameraPosition: [0, 0, 8.8],
    blurPx: 56,
    canvasOpacity: 0.7,
    primaryAccent: '#86be9e',
    secondaryAccent: '#decbb0',
    shapes: makeShapes([
      { position: [-3.1, 1.15, -0.7], rotation: [0.1, 0.18, 0.52], scale: 2.05, opacity: 1 },
      { position: [2.95, -0.95, -0.8], rotation: [0, 0, 0.4], scale: 1.75, opacity: 0.85 },
      { position: [4.8, 2.4, -1.5], rotation: [0.2, -0.2, -0.6], scale: 1.2, opacity: 0 },
      { position: [-4.4, -2.4, -1.4], rotation: [-0.1, 0.2, 0.8], scale: 1.2, opacity: 0 },
      { position: [0.5, -2.2, -1.0], rotation: [0.1, -0.1, 0.3], scale: 1.65, opacity: 0.75 },
    ]),
  },
  // /about -> warm sand pebble above ABOUT + mist-slate glow behind lower bio
  about: {
    key: 'about',
    cameraPosition: [0, 0, 8.6],
    blurPx: 48,
    canvasOpacity: 0.9,
    primaryAccent: '#86be9e',
    secondaryAccent: '#94a8b8',
    shapes: makeShapes([
      { position: [-5.6, 3.0, -2.0], rotation: [0.1, 0.2, -0.5], scale: 1.0, opacity: 0 },
      { position: [-1.55, 1.95, -0.3], rotation: [0.1, 0.2, 1.2], scale: 1.45, opacity: 1 },
      { position: [6.0, 2.6, -2.2], rotation: [0.2, -0.2, -0.5], scale: 1.0, opacity: 0 },
      { position: [-5.6, -3.2, -2.2], rotation: [0, 0.2, 0.6], scale: 1.0, opacity: 0 },
      { position: [-0.35, -1.85, -0.2], rotation: [0.1, -0.15, 0.45], scale: 2.1, opacity: 1 },
    ]),
  },
  // /contact -> warm persimmon-coral & yuzu-lime glowing diagonally
  contact: {
    key: 'contact',
    cameraPosition: [0, 0, 8.6],
    blurPx: 50,
    canvasOpacity: 0.9,
    primaryAccent: '#ec8a68',
    secondaryAccent: '#e3e87d',
    shapes: makeShapes([
      { position: [-6.0, 3.2, -2.2], rotation: [0.1, 0.2, -0.5], scale: 1.0, opacity: 0 },
      { position: [6.0, 3.0, -2.2], rotation: [0, 0, 0], scale: 1.0, opacity: 0 },
      { position: [-1.15, -1.05, -0.35], rotation: [0.15, -0.2, -0.68], scale: 2.15, opacity: 1 },
      { position: [1.35, 0.78, -0.3], rotation: [-0.15, 0.25, 0.52], scale: 2.05, opacity: 1 },
      { position: [6.0, -3.2, -2.2], rotation: [0.1, -0.2, 0.3], scale: 1.0, opacity: 0 },
    ]),
  },
};

export function getPresetByKey(key: FormationKey): ScenePreset {
  return PRESETS[key];
}

export function resolveScenePreset(
  pathname: string,
  options?: {
    isMenuOpen?: boolean;
    heroHover?: 'full' | 'nick' | null;
    accentOverride?: { primary: string; secondary: string } | null;
  },
): ScenePreset {
  let base: ScenePreset;

  if (options?.isMenuOpen) {
    base = PRESETS.menu;
  } else if (pathname === '/' || pathname === '') {
    if (options?.heroHover) {
      base = PRESETS.monogramDr;
    } else {
      base = PRESETS.home;
    }
  } else if (pathname === '/work') {
    base = PRESETS.work;
  } else if (pathname.startsWith('/work/')) {
    base = PRESETS.workDetail;
  } else if (pathname.startsWith('/about')) {
    base = PRESETS.about;
  } else if (pathname.startsWith('/contact')) {
    base = PRESETS.contact;
  } else {
    base = PRESETS.home;
  }

  if (!options?.accentOverride) {
    return base;
  }

  return {
    ...base,
    primaryAccent: options.accentOverride.primary,
    secondaryAccent: options.accentOverride.secondary,
  };
}
