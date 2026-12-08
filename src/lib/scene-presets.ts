export type FormationKey =
  | 'home'
  | 'monogramFull'
  | 'monogramNick'
  | 'menu'
  | 'work'
  | 'workDetail'
  | 'about'
  | 'contact';

export type OrganicShapeKind =
  | 'sWave'
  | 'orb'
  | 'uArchWide'
  | 'cArc'
  | 'uLoopDeep';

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

// Soft airbrushed milky pastel gradients matching editorial risograph tone
export const LIGHT_GRADIENTS = {
  limeMint: ['#eaf8a8', '#96f6d8'] as const,
  mintBlush: ['#a8f0d8', '#f4bccb'] as const,
  peachLime: ['#f7bec9', '#f4f6a8'] as const,
  periwinkleRose: ['#a8baf7', '#f3bcd5'] as const,
  aquaSky: ['#86f5e0', '#a6c2f9'] as const,
} as const;

export const DARK_OBSIDIAN: readonly [string, string] = ['#22222a', '#31313d'];

interface ShapeTransform {
  position: [number, number, number];
  rotation: [number, number, number];
  scale: number;
  opacity?: number;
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
      id: 'shape-wave',
      kind: 'sWave',
      position: transforms[0].position,
      rotation: transforms[0].rotation,
      scale: transforms[0].scale,
      opacity: transforms[0].opacity ?? 1,
      lightColors: LIGHT_GRADIENTS.limeMint,
      darkColors: DARK_OBSIDIAN,
      wobbleOffset: 0.72,
      floatSpeed: 0.85,
      floatAmplitude: 0.12,
    },
    {
      id: 'shape-orb',
      kind: 'orb',
      position: transforms[1].position,
      rotation: transforms[1].rotation,
      scale: transforms[1].scale,
      opacity: transforms[1].opacity ?? 1,
      lightColors: LIGHT_GRADIENTS.mintBlush,
      darkColors: DARK_OBSIDIAN,
      wobbleOffset: 1.05,
      floatSpeed: 1.05,
      floatAmplitude: 0.14,
    },
    {
      id: 'shape-arch-top',
      kind: 'uArchWide',
      position: transforms[2].position,
      rotation: transforms[2].rotation,
      scale: transforms[2].scale,
      opacity: transforms[2].opacity ?? 1,
      lightColors: LIGHT_GRADIENTS.peachLime,
      darkColors: DARK_OBSIDIAN,
      wobbleOffset: 0.64,
      floatSpeed: 0.82,
      floatAmplitude: 0.13,
    },
    {
      id: 'shape-arc-bottom',
      kind: 'cArc',
      position: transforms[3].position,
      rotation: transforms[3].rotation,
      scale: transforms[3].scale,
      opacity: transforms[3].opacity ?? 1,
      lightColors: LIGHT_GRADIENTS.periwinkleRose,
      darkColors: DARK_OBSIDIAN,
      wobbleOffset: 0.82,
      floatSpeed: 0.78,
      floatAmplitude: 0.12,
    },
    {
      id: 'shape-loop-bottom',
      kind: 'uLoopDeep',
      position: transforms[4].position,
      rotation: transforms[4].rotation,
      scale: transforms[4].scale,
      opacity: transforms[4].opacity ?? 1,
      lightColors: LIGHT_GRADIENTS.aquaSky,
      darkColors: DARK_OBSIDIAN,
      wobbleOffset: 0.68,
      floatSpeed: 0.9,
      floatAmplitude: 0.14,
    },
  ];
}

const PRESETS: Record<FormationKey, ScenePreset> = {
  home: {
    key: 'home',
    cameraPosition: [0, 0, 8.6],
    blurPx: 0,
    canvasOpacity: 1,
    primaryAccent: '#96f6d8',
    secondaryAccent: '#a8baf7',
    shapes: makeShapes([
      // Top-left sweeping S-wave pushed cleanly outside hero text halo
      { position: [-4.55, 2.55, 0.2], rotation: [0.12, 0.18, -0.62], scale: 1.38 },
      // Top-center orb peeking cleanly from top edge
      { position: [0.0, 3.32, -0.25], rotation: [0, 0, 0], scale: 1.02 },
      // Top-right rounded U-arch framing upper right corner
      { position: [4.68, 2.35, 0.1], rotation: [0.18, -0.32, -0.62], scale: 1.36 },
      // Bottom-left periwinkle-pink arc pushed cleanly to lower left
      { position: [-4.32, -2.85, 0.2], rotation: [-0.14, 0.22, 0.62], scale: 1.42 },
      // Bottom-right aqua-sky U-loop pushed cleanly clear of CTAs
      { position: [4.18, -2.72, 0.25], rotation: [0.16, -0.22, 0.34], scale: 1.38 },
    ]),
  },
  // Hovering "MOCHAMAD DANU RIZKYARTO" -> 5 shapes glide cleanly to left side forming 'dr' monogram
  monogramFull: {
    key: 'monogramFull',
    cameraPosition: [0, 0, 8.6],
    blurPx: 0,
    canvasOpacity: 1,
    primaryAccent: '#a8baf7',
    secondaryAccent: '#96f6d8',
    shapes: makeShapes([
      // Vertical stem of 'd'
      { position: [-2.65, 0.2, 0.35], rotation: [0, 0.08, 1.56], scale: 0.78 },
      // Dot accent linking the left arc of 'd'
      { position: [-4.55, 0.02, 0.42], rotation: [0, 0, 0], scale: 0.36 },
      // Lower bowl curve of 'd'
      { position: [-3.65, -0.78, 0.3], rotation: [0.06, 0.12, -1.62], scale: 0.72 },
      // Upper bowl curve of 'd'
      { position: [-3.65, 0.78, 0.28], rotation: [-0.06, 0.12, 1.58], scale: 0.72 },
      // Rounded 'r' curve to the right of 'd'
      { position: [-1.58, -0.25, 0.4], rotation: [0.08, -0.14, 0.32], scale: 0.76 },
    ]),
  },
  // Hovering "DANU" -> compact sculptural 'd' cluster on left side
  monogramNick: {
    key: 'monogramNick',
    cameraPosition: [0, 0, 8.6],
    blurPx: 0,
    canvasOpacity: 1,
    primaryAccent: '#86f5e0',
    secondaryAccent: '#f7bec9',
    shapes: makeShapes([
      { position: [-3.45, 0.12, 0.35], rotation: [0, 0.1, 1.56], scale: 0.82 },
      { position: [-2.25, 1.32, 0.4], rotation: [0, 0, 0], scale: 0.4 },
      { position: [-2.35, 0.62, 0.28], rotation: [0.08, -0.15, -0.92], scale: 0.7 },
      { position: [-2.35, -0.68, 0.32], rotation: [-0.08, 0.15, 0.85], scale: 0.74 },
      { position: [-1.82, -0.02, 0.42], rotation: [0.1, -0.12, -1.55], scale: 0.72 },
    ]),
  },
  // Menu open -> refined smaller left-third cluster leaving brand & 01-04 breathing room
  menu: {
    key: 'menu',
    cameraPosition: [0, 0, 8.6],
    blurPx: 0,
    canvasOpacity: 1,
    primaryAccent: '#96f6d8',
    secondaryAccent: '#a6c2f9',
    shapes: makeShapes([
      { position: [-4.55, 1.85, 0.2], rotation: [0.08, 0.18, 0.45], scale: 0.84 },
      { position: [-3.48, 1.12, 0.42], rotation: [0, 0, 0], scale: 0.4 },
      { position: [-5.15, -0.45, 0.18], rotation: [0.12, 0.2, 1.58], scale: 0.76 },
      { position: [-3.95, -2.28, 0.28], rotation: [-0.08, 0.15, 0.12], scale: 0.78 },
      { position: [-3.32, -0.22, 0.12], rotation: [0.06, -0.16, 1.55], scale: 0.82 },
    ]),
  },
  // /work -> ONLY the mint-lime diagonal wave is visible behind the right project list
  work: {
    key: 'work',
    cameraPosition: [0, 0, 8.6],
    blurPx: 52,
    canvasOpacity: 0.92,
    primaryAccent: '#96f6d8',
    secondaryAccent: '#eaf8a8',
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
    primaryAccent: '#78ffd1',
    secondaryAccent: '#a8baf7',
    shapes: makeShapes([
      { position: [-3.1, 1.15, -0.7], rotation: [0.1, 0.18, 0.52], scale: 2.05, opacity: 1 },
      { position: [2.95, -0.95, -0.8], rotation: [0, 0, 0], scale: 1.55, opacity: 0.85 },
      { position: [4.8, 2.4, -1.5], rotation: [0.2, -0.2, -0.6], scale: 1.2, opacity: 0 },
      { position: [-4.4, -2.4, -1.4], rotation: [-0.1, 0.2, 0.8], scale: 1.2, opacity: 0 },
      { position: [0.5, -2.2, -1.0], rotation: [0.1, -0.1, 0.3], scale: 1.65, opacity: 0.75 },
    ]),
  },
  // /about -> ONLY mint orb above ABOUT + aqua-sky U-loop behind lower bio
  about: {
    key: 'about',
    cameraPosition: [0, 0, 8.6],
    blurPx: 48,
    canvasOpacity: 0.9,
    primaryAccent: '#86f5e0',
    secondaryAccent: '#a6c2f9',
    shapes: makeShapes([
      { position: [-5.6, 3.0, -2.0], rotation: [0.1, 0.2, -0.5], scale: 1.0, opacity: 0 },
      { position: [-1.55, 1.95, -0.3], rotation: [0, 0, 0], scale: 1.2, opacity: 1 },
      { position: [6.0, 2.6, -2.2], rotation: [0.2, -0.2, -0.5], scale: 1.0, opacity: 0 },
      { position: [-5.6, -3.2, -2.2], rotation: [0, 0.2, 0.6], scale: 1.0, opacity: 0 },
      { position: [-0.35, -1.85, -0.2], rotation: [0.1, -0.15, 0.38], scale: 2.1, opacity: 1 },
    ]),
  },
  // /contact -> ONLY peach-lime arch + periwinkle-rose arc glowing diagonally
  contact: {
    key: 'contact',
    cameraPosition: [0, 0, 8.6],
    blurPx: 50,
    canvasOpacity: 0.9,
    primaryAccent: '#f7bec9',
    secondaryAccent: '#a8baf7',
    shapes: makeShapes([
      { position: [-6.0, 3.2, -2.2], rotation: [0.1, 0.2, -0.5], scale: 1.0, opacity: 0 },
      { position: [6.0, 3.0, -2.2], rotation: [0, 0, 0], scale: 1.0, opacity: 0 },
      { position: [-1.15, -1.05, -0.35], rotation: [0.15, -0.2, -0.68], scale: 2.0, opacity: 1 },
      { position: [1.35, 0.78, -0.3], rotation: [-0.15, 0.25, 0.52], scale: 2.08, opacity: 1 },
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
    if (options?.heroHover === 'full') {
      base = PRESETS.monogramFull;
    } else if (options?.heroHover === 'nick') {
      base = PRESETS.monogramNick;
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
