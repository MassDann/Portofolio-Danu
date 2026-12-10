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

// Restrained two-tone palette: Deep Forest Green & Warm Amber only (70/20/10 hierarchy)
export const LIGHT_GRADIENTS = {
  forestDeep: ['#0E4D3C', '#216A55'] as const,
  forestSoft: ['#165C49', '#2E7A63'] as const,
  amberWarm: ['#E8A33D', '#F2C06B'] as const,
} as const;

// Dark mode two-tone specular finish: Deep Forest Obsidian & Muted Amber
export const DARK_OBSIDIAN: readonly [string, string] = ['#142820', '#244A3A'];
export const DARK_AMBER: readonly [string, string] = ['#5E4018', '#996A27'];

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
      lightColors: LIGHT_GRADIENTS.forestDeep,
      darkColors: DARK_OBSIDIAN,
      wobbleOffset: 0.72,
      floatSpeed: 0.85,
      floatAmplitude: transforms[0].floatAmplitude ?? 0.1,
    },
    {
      id: 'bubble-r-leg',
      kind: 'rLeg',
      position: transforms[1].position,
      rotation: transforms[1].rotation,
      scale: transforms[1].scale,
      opacity: transforms[1].opacity ?? 1,
      lightColors: LIGHT_GRADIENTS.amberWarm,
      darkColors: DARK_AMBER,
      wobbleOffset: 1.05,
      floatSpeed: 1.0,
      floatAmplitude: transforms[1].floatAmplitude ?? 0.1,
    },
    {
      id: 'bubble-r-bowl',
      kind: 'rBowl',
      position: transforms[2].position,
      rotation: transforms[2].rotation,
      scale: transforms[2].scale,
      opacity: transforms[2].opacity ?? 1,
      lightColors: LIGHT_GRADIENTS.forestSoft,
      darkColors: DARK_OBSIDIAN,
      wobbleOffset: 0.64,
      floatSpeed: 0.82,
      floatAmplitude: transforms[2].floatAmplitude ?? 0.1,
    },
    {
      id: 'bubble-d-bowl',
      kind: 'dBowl',
      position: transforms[3].position,
      rotation: transforms[3].rotation,
      scale: transforms[3].scale,
      opacity: transforms[3].opacity ?? 1,
      lightColors: LIGHT_GRADIENTS.amberWarm,
      darkColors: DARK_AMBER,
      wobbleOffset: 0.82,
      floatSpeed: 0.78,
      floatAmplitude: transforms[3].floatAmplitude ?? 0.1,
    },
    {
      id: 'bubble-r-stem',
      kind: 'rStem',
      position: transforms[4].position,
      rotation: transforms[4].rotation,
      scale: transforms[4].scale,
      opacity: transforms[4].opacity ?? 1,
      lightColors: LIGHT_GRADIENTS.forestDeep,
      darkColors: DARK_OBSIDIAN,
      wobbleOffset: 0.68,
      floatSpeed: 0.9,
      floatAmplitude: transforms[4].floatAmplitude ?? 0.1,
    },
  ];
}

const PRESETS: Record<FormationKey, ScenePreset> = {
  // Default Home: restrained two-tone shapes framing far outer corners, clear of hero text
  home: {
    key: 'home',
    cameraPosition: [0, 0, 8.8],
    blurPx: 0,
    canvasOpacity: 0.34,
    primaryAccent: '#0E4D3C',
    secondaryAccent: '#E8A33D',
    shapes: makeShapes([
      // Far top-left forest green pill
      { position: [-5.65, 3.05, -0.3], rotation: [0.12, 0.18, -0.68], scale: 1.22 },
      // Far top-right subtle amber accent
      { position: [5.55, 3.1, -0.4], rotation: [0.14, -0.22, 1.35], scale: 1.08 },
      // Outer right forest arch (pushed well past hero text)
      { position: [6.05, 0.65, -0.5], rotation: [0.16, -0.26, -2.35], scale: 1.18, opacity: 0.55 },
      // Far bottom-left warm amber arc
      { position: [-5.35, -3.1, -0.3], rotation: [-0.12, 0.2, 1.18], scale: 1.15 },
      // Far bottom-right forest green rod
      { position: [5.45, -3.0, -0.25], rotation: [0.14, -0.22, 0.52], scale: 1.2 },
    ]),
  },
  // Hovering "DANU RIZKYARTO" or "DANU" -> all 5 shapes swoop into two-tone Forest & Amber "DR"
  monogramDr: {
    key: 'monogramDr',
    cameraPosition: [0, 0, 8.6],
    blurPx: 0,
    canvasOpacity: 0.78,
    primaryAccent: '#0E4D3C',
    secondaryAccent: '#E8A33D',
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
    canvasOpacity: 0.42,
    primaryAccent: '#0E4D3C',
    secondaryAccent: '#E8A33D',
    shapes: makeShapes([
      { position: [-4.55, 1.85, 0.2], rotation: [0.08, 0.18, 0.55], scale: 0.88 },
      { position: [-3.48, 1.12, 0.42], rotation: [0.1, 0.15, 0.9], scale: 0.62 },
      { position: [-5.05, -0.42, 0.18], rotation: [0.12, 0.2, 1.6], scale: 0.96 },
      { position: [-3.85, -2.25, 0.28], rotation: [-0.08, 0.15, 1.4], scale: 0.82 },
      { position: [-3.35, -0.18, 0.12], rotation: [0.06, -0.16, -0.42], scale: 0.86 },
    ]),
  },
  // /work -> restrained forest green glow behind right project list
  work: {
    key: 'work',
    cameraPosition: [0, 0, 8.6],
    blurPx: 26,
    canvasOpacity: 0.26,
    primaryAccent: '#0E4D3C',
    secondaryAccent: '#E8A33D',
    shapes: makeShapes([
      { position: [2.55, 0.55, -0.4], rotation: [0.08, 0.16, 0.78], scale: 2.35, opacity: 1 },
      { position: [4.2, 2.2, -1.2], rotation: [0, 0, 0], scale: 1.0, opacity: 0 },
      { position: [6.0, -2.4, -2.0], rotation: [0.2, -0.2, -0.4], scale: 1.0, opacity: 0 },
      { position: [-6.0, 2.8, -2.0], rotation: [0, 0.2, 0.6], scale: 1.0, opacity: 0 },
      { position: [2.2, -1.8, -0.8], rotation: [0.1, -0.2, 0.45], scale: 1.2, opacity: 0 },
    ]),
  },
  // /work/[slug] -> subtle forest & amber aura
  workDetail: {
    key: 'workDetail',
    cameraPosition: [0, 0, 8.8],
    blurPx: 28,
    canvasOpacity: 0.24,
    primaryAccent: '#0E4D3C',
    secondaryAccent: '#E8A33D',
    shapes: makeShapes([
      { position: [-3.1, 1.15, -0.7], rotation: [0.1, 0.18, 0.52], scale: 2.05, opacity: 1 },
      { position: [2.95, -0.95, -0.8], rotation: [0, 0, 0.4], scale: 1.75, opacity: 0.85 },
      { position: [4.8, 2.4, -1.5], rotation: [0.2, -0.2, -0.6], scale: 1.2, opacity: 0 },
      { position: [-4.4, -2.4, -1.4], rotation: [-0.1, 0.2, 0.8], scale: 1.2, opacity: 0 },
      { position: [0.5, -2.2, -1.0], rotation: [0.1, -0.1, 0.3], scale: 1.65, opacity: 0.75 },
    ]),
  },
  // /about -> soft amber & forest ambient glow
  about: {
    key: 'about',
    cameraPosition: [0, 0, 8.6],
    blurPx: 24,
    canvasOpacity: 0.24,
    primaryAccent: '#0E4D3C',
    secondaryAccent: '#E8A33D',
    shapes: makeShapes([
      { position: [-5.6, 3.0, -2.0], rotation: [0.1, 0.2, -0.5], scale: 1.0, opacity: 0 },
      { position: [-1.55, 1.95, -0.3], rotation: [0.1, 0.2, 1.2], scale: 1.45, opacity: 1 },
      { position: [6.0, 2.6, -2.2], rotation: [0.2, -0.2, -0.5], scale: 1.0, opacity: 0 },
      { position: [-5.6, -3.2, -2.2], rotation: [0, 0.2, 0.6], scale: 1.0, opacity: 0 },
      { position: [-0.35, -1.85, -0.2], rotation: [0.1, -0.15, 0.45], scale: 2.1, opacity: 1 },
    ]),
  },
  // /contact -> soft forest & amber diagonal glow
  contact: {
    key: 'contact',
    cameraPosition: [0, 0, 8.6],
    blurPx: 25,
    canvasOpacity: 0.26,
    primaryAccent: '#0E4D3C',
    secondaryAccent: '#E8A33D',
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
