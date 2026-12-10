'use client';

import React, {
  Component,
  useMemo,
  useRef,
  useSyncExternalStore,
} from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { usePathname } from 'next/navigation';
import * as THREE from 'three';
import { usePortfolio, type ThemeMode } from '@/context/portfolio-context';
import {
  LIGHT_GRADIENTS,
  resolveScenePreset,
  type OrganicShapeKind,
  type OrganicShapeTarget,
  type ScenePreset,
} from '@/lib/scene-presets';

const SHIFTING_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uOffset;
  uniform float uWobble;

  varying vec3 vViewPosition;
  varying vec3 vViewNormal;

  void main() {
    float theta = sin(uTime * uOffset + position.y * 0.85) * 0.5 * uWobble;
    float c = cos(theta);
    float s = sin(theta);
    mat3 twist = mat3(
      c, 0.0, s,
      0.0, 1.0, 0.0,
      -s, 0.0, c
    );

    vec3 transformed = twist * position;
    vec3 transformedNormal = normalize(twist * normal);

    vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0);
    vViewPosition = -mvPosition.xyz;
    vViewNormal = normalize(normalMatrix * transformedNormal);

    gl_Position = projectionMatrix * mvPosition;
  }
`;

const SHIFTING_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColor1;
  uniform vec3 uColor2;
  uniform float uGlossBoost;
  uniform float uOpacity;

  varying vec3 vViewPosition;
  varying vec3 vViewNormal;

  void main() {
    if (uOpacity < 0.005) discard;

    vec3 viewDir = normalize(vViewPosition);
    vec3 n = normalize(vViewNormal);

    vec3 xAxis = normalize(vec3(viewDir.z, 0.0, -viewDir.x));
    vec3 yAxis = cross(viewDir, xAxis);
    vec2 mUv = vec2(dot(xAxis, n), dot(yAxis, n)) * 0.495 + 0.5;
    mUv = clamp(mUv, 0.0, 1.0);

    float pinprick = clamp(0.0022 / max(distance(1.0 - mUv, vec2(0.35, 0.35)), 0.007), 0.0, 0.92) * uGlossBoost;
    float softSheen = max(0.0, 0.52 - distance(mUv, vec2(0.5))) * 0.14;
    float rimFade = pow(1.0 - max(dot(n, viewDir), 0.0), 2.5) * 0.07;

    vec3 gradientColor = mix(uColor1, uColor2, smoothstep(0.08, 0.92, mUv.y));
    vec3 finalColor = gradientColor + vec3(pinprick) + vec3(softSheen) + vec3(rimFade);

    gl_FragColor = vec4(finalColor, uOpacity);
  }
`;

let cachedWebGLResult: boolean | undefined;

function getWebGLSnapshot(): boolean {
  if (cachedWebGLResult !== undefined) return cachedWebGLResult;
  try {
    const canvas = document.createElement('canvas');
    cachedWebGLResult = Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl')),
    );
  } catch {
    cachedWebGLResult = false;
  }
  return cachedWebGLResult;
}

function subscribeNoop(): () => void {
  return () => {};
}

function getServerNullSnapshot(): null {
  return null;
}

function getBodySnapshot(): HTMLElement {
  return document.body;
}

/**
 * Generates a single unified BufferGeometry along a 3D spline with mathematically
 * C1-continuous hemispherical end-caps (zero visible seam or crease).
 */
function createSeamlessRoundedTubeGeometry(
  curve: THREE.CatmullRomCurve3,
  radius: number,
  tubularSegments = 56,
  radialSegments = 26,
  capRings = 10,
): THREE.BufferGeometry {
  const frames = curve.computeFrenetFrames(tubularSegments, false);
  const totalRings = capRings + (tubularSegments + 1) + capRings;
  const vertsPerRing = radialSegments + 1;

  const positions: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const center = new THREE.Vector3();
  const vertex = new THREE.Vector3();
  const normal = new THREE.Vector3();

  const pushRing = (
    ringCenter: THREE.Vector3,
    nVec: THREE.Vector3,
    bVec: THREE.Vector3,
    tVec: THREE.Vector3,
    ringRadius: number,
    axialOffset: number,
    normalTiltSin: number,
    normalTiltCos: number,
    vCoord: number,
  ) => {
    for (let j = 0; j <= radialSegments; j++) {
      const u = j / radialSegments;
      const theta = u * Math.PI * 2;
      const cosT = Math.cos(theta);
      const sinT = Math.sin(theta);

      const radialX = cosT * nVec.x + sinT * bVec.x;
      const radialY = cosT * nVec.y + sinT * bVec.y;
      const radialZ = cosT * nVec.z + sinT * bVec.z;

      vertex.set(
        ringCenter.x + radialX * ringRadius + tVec.x * axialOffset,
        ringCenter.y + radialY * ringRadius + tVec.y * axialOffset,
        ringCenter.z + radialZ * ringRadius + tVec.z * axialOffset,
      );

      normal
        .set(
          radialX * normalTiltCos + tVec.x * normalTiltSin,
          radialY * normalTiltCos + tVec.y * normalTiltSin,
          radialZ * normalTiltCos + tVec.z * normalTiltSin,
        )
        .normalize();

      positions.push(vertex.x, vertex.y, vertex.z);
      normals.push(normal.x, normal.y, normal.z);
      uvs.push(u, vCoord);
    }
  };

  const startPoint = curve.getPointAt(0);
  const startT = frames.tangents[0];
  const startN = frames.normals[0];
  const startB = frames.binormals[0];

  for (let i = 0; i < capRings; i++) {
    const frac = i / capRings;
    const phi = (1 - frac) * (Math.PI / 2);
    pushRing(
      startPoint,
      startN,
      startB,
      startT,
      radius * Math.cos(phi),
      -radius * Math.sin(phi),
      -Math.sin(phi),
      Math.cos(phi),
      0,
    );
  }

  for (let i = 0; i <= tubularSegments; i++) {
    const t = i / tubularSegments;
    curve.getPointAt(t, center);
    pushRing(
      center,
      frames.normals[i],
      frames.binormals[i],
      frames.tangents[i],
      radius,
      0,
      0,
      1,
      t,
    );
  }

  const endPoint = curve.getPointAt(1);
  const endT = frames.tangents[tubularSegments];
  const endN = frames.normals[tubularSegments];
  const endB = frames.binormals[tubularSegments];

  for (let i = 1; i <= capRings; i++) {
    const frac = i / capRings;
    const phi = frac * (Math.PI / 2);
    pushRing(
      endPoint,
      endN,
      endB,
      endT,
      radius * Math.cos(phi),
      radius * Math.sin(phi),
      Math.sin(phi),
      Math.cos(phi),
      1,
    );
  }

  for (let ring = 0; ring < totalRings - 1; ring++) {
    const rowA = ring * vertsPerRing;
    const rowB = (ring + 1) * vertsPerRing;
    for (let j = 0; j < radialSegments; j++) {
      const a = rowA + j;
      const b = rowB + j;
      const c = rowB + j + 1;
      const d = rowA + j + 1;
      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  return geometry;
}

/**
 * Five modular plump rounded-tube pieces that float organically around the viewport
 * and physically fly together to lock into both capital "DR" and lowercase "dr."
 * with zero extra pop-in objects.
 */
function buildOrganicGeometry(kind: OrganicShapeKind): THREE.BufferGeometry {
  const uniformRadius = 0.34;
  let points: THREE.Vector3[];

  switch (kind) {
    case 'dStem':
    case 'rStem': {
      // Straight vertical rounded capsule stem (height ~2.58 with dome caps)
      points = [
        new THREE.Vector3(0, -0.95, 0),
        new THREE.Vector3(0, -0.32, 0),
        new THREE.Vector3(0, 0.32, 0),
        new THREE.Vector3(0, 0.95, 0),
      ];
      break;
    }
    case 'dBowl': {
      // Full-height 180-degree right semicircular bowl of D (flips 180 deg for lowercase d)
      points = Array.from({ length: 11 }, (_, i) => {
        const angle = Math.PI / 2 - (i / 10) * Math.PI;
        return new THREE.Vector3(
          Math.cos(angle) * 1.12,
          Math.sin(angle) * 0.95,
          Math.cos(angle) * 0.05,
        );
      });
      break;
    }
    case 'rBowl': {
      // Compact upper-half 180-degree loop of R (rotates into curved top hook of lowercase r)
      points = Array.from({ length: 11 }, (_, i) => {
        const angle = Math.PI / 2 - (i / 10) * Math.PI;
        return new THREE.Vector3(
          Math.cos(angle) * 0.86,
          Math.sin(angle) * 0.48,
          Math.cos(angle) * 0.04,
        );
      });
      break;
    }
    case 'rLeg': {
      // Compact chunky rounded capsule leg of R (and top-center floating pebble on Home)
      points = [
        new THREE.Vector3(0, -0.5, 0),
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(0, 0.5, 0),
      ];
      break;
    }
  }

  const curve = new THREE.CatmullRomCurve3(points, false, 'centripetal');
  return createSeamlessRoundedTubeGeometry(curve, uniformRadius, 68, 36, 14);
}

class WebGLErrorBoundary extends Component<
  { fallback: React.ReactNode; onErrorReady: () => void; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: {
    fallback: React.ReactNode;
    onErrorReady: () => void;
    children: React.ReactNode;
  }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  componentDidCatch(): void {
    this.props.onErrorReady();
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function FirstFrameHandshake({ onReady }: { onReady: () => void }) {
  const notifiedRef = useRef(false);

  useFrame(() => {
    if (!notifiedRef.current) {
      notifiedRef.current = true;
      onReady();
    }
  });

  return null;
}

const INITIAL_LIGHT_COLORS: Record<OrganicShapeKind, readonly [string, string]> = {
  dStem: LIGHT_GRADIENTS.forestDeep,
  rLeg: LIGHT_GRADIENTS.amberWarm,
  rBowl: LIGHT_GRADIENTS.forestSoft,
  dBowl: LIGHT_GRADIENTS.amberWarm,
  rStem: LIGHT_GRADIENTS.forestDeep,
};

const GEOMETRY_CACHE = new Map<OrganicShapeKind, THREE.BufferGeometry>();

function getSharedOrganicGeometry(kind: OrganicShapeKind): THREE.BufferGeometry {
  const cached = GEOMETRY_CACHE.get(kind);
  if (cached) return cached;
  const created = buildOrganicGeometry(kind);
  GEOMETRY_CACHE.set(kind, created);
  return created;
}

// Staggered spring cadence so "D" locks in smoothly ahead of "R" with gentle tactile settle
const SPRING_CADENCE: readonly { stiffness: number; damping: number }[] = [
  { stiffness: 132, damping: 12.4 }, // dStem (arrives first)
  { stiffness: 86, damping: 10.8 },  // rLeg (finishing kick of R)
  { stiffness: 102, damping: 11.4 }, // rBowl
  { stiffness: 120, damping: 12.0 }, // dBowl (completes D)
  { stiffness: 110, damping: 11.6 }, // rStem (starts R)
];

function stepSpring(
  current: number,
  target: number,
  velocity: number,
  stiffness: number,
  damping: number,
  dt: number,
): [number, number] {
  const force = (target - current) * stiffness;
  const nextVel = (velocity + force * dt) * Math.exp(-damping * dt);
  return [current + nextVel * dt, nextVel];
}

function OrganicTubeMesh({
  target,
  theme,
  useProjectTint,
  projectColors,
  reducedMotion,
  isCompactViewport,
  isAssembled,
  index,
}: {
  target: OrganicShapeTarget;
  theme: ThemeMode;
  useProjectTint: boolean;
  projectColors: readonly [string, string];
  reducedMotion: boolean;
  isCompactViewport: boolean;
  isAssembled: boolean;
  index: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const initializedRef = useRef(false);
  const spinImpulseRef = useRef(0);
  const hoveredRef = useRef(false);
  const prevAssembledRef = useRef(isAssembled);
  const velPosRef = useRef<[number, number, number]>([0, 0, 0]);
  const velRotRef = useRef<[number, number, number]>([0, 0, 0]);
  const velScaleRef = useRef(0);
  const basePosRef = useRef<[number, number, number]>([0, 0, 0]);
  const baseRotRef = useRef<[number, number, number]>([0, 0, 0]);
  const baseScaleRef = useRef(1);

  const geometry = useMemo(() => getSharedOrganicGeometry(target.kind), [target.kind]);

  const shaderArgs = useMemo(() => {
    const [initialC1, initialC2] = INITIAL_LIGHT_COLORS[target.kind];
    return {
      vertexShader: SHIFTING_VERTEX_SHADER,
      fragmentShader: SHIFTING_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: true,
      uniforms: {
        uTime: { value: 0 },
        uOffset: { value: target.wobbleOffset },
        uWobble: { value: 0.16 },
        uColor1: { value: new THREE.Color(initialC1) },
        uColor2: { value: new THREE.Color(initialC2) },
        uGlossBoost: { value: 1.0 },
        uOpacity: { value: 1.0 },
      },
    };
  }, [target.kind, target.wobbleOffset]);

  const targetColor1 = useMemo(() => {
    if (theme === 'dark') {
      return new THREE.Color(target.darkColors[0]);
    }
    if (useProjectTint) {
      return new THREE.Color(projectColors[0]);
    }
    return new THREE.Color(target.lightColors[0]);
  }, [theme, useProjectTint, projectColors, target.darkColors, target.lightColors]);

  const targetColor2 = useMemo(() => {
    if (theme === 'dark') {
      return new THREE.Color(target.darkColors[1]);
    }
    if (useProjectTint) {
      return new THREE.Color(projectColors[1]);
    }
    return new THREE.Color(target.lightColors[1]);
  }, [theme, useProjectTint, projectColors, target.darkColors, target.lightColors]);

  useFrame((state, delta) => {
    const mesh = meshRef.current;
    if (!mesh) return;

    const dt = Math.min(delta, 0.05);
    const elapsed = state.clock.elapsedTime;

    const compactScale = isCompactViewport ? 0.54 : 1;
    const posX = isCompactViewport ? target.position[0] * 0.46 : target.position[0];
    const posY = isCompactViewport ? target.position[1] * 0.72 : target.position[1];
    const posZ = target.position[2];

    const mat = mesh.material as THREE.ShaderMaterial;

    if (!initializedRef.current) {
      initializedRef.current = true;
      basePosRef.current = [posX, posY, posZ];
      baseRotRef.current = [target.rotation[0], target.rotation[1], target.rotation[2]];
      baseScaleRef.current = target.scale * compactScale;
      mesh.position.set(posX, posY, posZ);
      mesh.rotation.set(target.rotation[0], target.rotation[1], target.rotation[2]);
      mesh.scale.setScalar(target.scale * compactScale);
      mat.uniforms.uOpacity.value = target.opacity;
      mat.depthWrite = target.opacity > 0.85;
      (mat.uniforms.uColor1.value as THREE.Color).copy(targetColor1);
      (mat.uniforms.uColor2.value as THREE.Color).copy(targetColor2);
      mesh.visible = target.opacity > 0.01;
      return;
    }

    // Add a subtle celebratory 3D flip impulse when locking into or releasing from "DR"
    if (prevAssembledRef.current !== isAssembled) {
      prevAssembledRef.current = isAssembled;
      if (!reducedMotion) {
        const direction = index % 2 === 0 ? 1 : -1;
        velRotRef.current[1] += isAssembled ? direction * 5.2 : -direction * 3.2;
        velPosRef.current[2] += isAssembled ? 2.6 : -1.4;
      }
    }

    mat.uniforms.uTime.value = reducedMotion ? 0 : elapsed;
    const desiredWobble = reducedMotion ? 0 : isAssembled ? 0.045 : 0.16;
    mat.uniforms.uWobble.value = THREE.MathUtils.damp(
      mat.uniforms.uWobble.value as number,
      desiredWobble,
      5.0,
      dt,
    );
    mat.uniforms.uGlossBoost.value = theme === 'dark' ? 1.15 : 0.95;

    const nextOpacity = THREE.MathUtils.damp(
      mat.uniforms.uOpacity.value as number,
      target.opacity,
      4.8,
      dt,
    );
    mat.uniforms.uOpacity.value = nextOpacity;
    mat.depthWrite = nextOpacity > 0.85;
    mesh.visible = nextOpacity > 0.01;

    const colorStep = 1 - Math.exp(-5.0 * dt);
    (mat.uniforms.uColor1.value as THREE.Color).lerp(targetColor1, colorStep);
    (mat.uniforms.uColor2.value as THREE.Color).lerp(targetColor2, colorStep);

    const idleY = reducedMotion
      ? 0
      : Math.sin(elapsed * target.floatSpeed + index * 1.45) * target.floatAmplitude;
    const idleRotZ =
      reducedMotion || isAssembled
        ? 0
        : Math.cos(elapsed * 0.42 + index * 1.1) * 0.06;

    spinImpulseRef.current = THREE.MathUtils.damp(spinImpulseRef.current, 0, 3.0, dt);

    const cadence = SPRING_CADENCE[index % SPRING_CADENCE.length];
    const stiffness = reducedMotion ? 220 : cadence.stiffness;
    const damping = reducedMotion ? 28 : cadence.damping;
    const subSteps = dt > 0.016 ? 2 : 1;
    const stepDt = dt / subSteps;

    const hoverBoost = hoveredRef.current && !reducedMotion && !isAssembled ? 1.06 : 1.0;
    const desiredScale = target.scale * compactScale * hoverBoost;

    for (let s = 0; s < subSteps; s++) {
      [basePosRef.current[0], velPosRef.current[0]] = stepSpring(
        basePosRef.current[0],
        posX,
        velPosRef.current[0],
        stiffness,
        damping,
        stepDt,
      );
      [basePosRef.current[1], velPosRef.current[1]] = stepSpring(
        basePosRef.current[1],
        posY,
        velPosRef.current[1],
        stiffness,
        damping,
        stepDt,
      );
      [basePosRef.current[2], velPosRef.current[2]] = stepSpring(
        basePosRef.current[2],
        posZ,
        velPosRef.current[2],
        stiffness,
        damping,
        stepDt,
      );

      [baseRotRef.current[0], velRotRef.current[0]] = stepSpring(
        baseRotRef.current[0],
        target.rotation[0],
        velRotRef.current[0],
        stiffness * 0.92,
        damping,
        stepDt,
      );
      [baseRotRef.current[1], velRotRef.current[1]] = stepSpring(
        baseRotRef.current[1],
        target.rotation[1],
        velRotRef.current[1],
        stiffness * 0.92,
        damping,
        stepDt,
      );
      [baseRotRef.current[2], velRotRef.current[2]] = stepSpring(
        baseRotRef.current[2],
        target.rotation[2],
        velRotRef.current[2],
        stiffness * 0.92,
        damping,
        stepDt,
      );

      [baseScaleRef.current, velScaleRef.current] = stepSpring(
        baseScaleRef.current,
        desiredScale,
        velScaleRef.current,
        stiffness * 1.05,
        damping * 1.15,
        stepDt,
      );
    }

    // Orbital 3D depth arc proportional to flight speed so bubbles swoop gracefully in 3D
    const flightSpeed = Math.hypot(velPosRef.current[0], velPosRef.current[1]);
    const orbitalLiftZ = reducedMotion ? 0 : Math.min(flightSpeed * 0.09, 0.55);

    mesh.position.set(
      basePosRef.current[0],
      basePosRef.current[1] + idleY,
      basePosRef.current[2] + orbitalLiftZ,
    );
    mesh.rotation.set(
      baseRotRef.current[0] + spinImpulseRef.current * 0.4,
      baseRotRef.current[1] + spinImpulseRef.current,
      baseRotRef.current[2] + idleRotZ,
    );
    mesh.scale.setScalar(Math.max(0.05, baseScaleRef.current));
  });

  return (
    <mesh
      ref={meshRef}
      geometry={geometry}
      onPointerOver={(event) => {
        event.stopPropagation();
        hoveredRef.current = true;
      }}
      onPointerOut={() => {
        hoveredRef.current = false;
      }}
      onClick={(event) => {
        event.stopPropagation();
        if (!reducedMotion) {
          spinImpulseRef.current += 1.35;
        }
      }}
    >
      <shaderMaterial args={[shaderArgs]} />
    </mesh>
  );
}

function ShiftingSceneCluster({
  preset,
  theme,
  useProjectTint,
  reducedMotion,
}: {
  preset: ScenePreset;
  theme: ThemeMode;
  useProjectTint: boolean;
  reducedMotion: boolean;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const viewportWidth = useThree((s) => s.viewport.width);
  const isCompactViewport = viewportWidth < 7.2;
  const isAssembled = preset.key === 'monogramDr';
  const projectColors = useMemo<readonly [string, string]>(
    () => [preset.primaryAccent, preset.secondaryAccent],
    [preset.primaryAccent, preset.secondaryAccent],
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);

    const camX = THREE.MathUtils.damp(
      state.camera.position.x,
      preset.cameraPosition[0],
      5.5,
      dt,
    );
    const camY = THREE.MathUtils.damp(
      state.camera.position.y,
      preset.cameraPosition[1],
      5.5,
      dt,
    );
    const camZ = THREE.MathUtils.damp(
      state.camera.position.z,
      preset.cameraPosition[2],
      5.5,
      dt,
    );
    state.camera.position.set(camX, camY, camZ);

    const root = rootRef.current;
    if (!root) return;

    const pointerScale = isAssembled ? 0.1 : 0.2;
    const pointerX = reducedMotion ? 0 : state.pointer.x * pointerScale;
    const pointerY = reducedMotion ? 0 : -state.pointer.y * (pointerScale * 0.7);

    root.rotation.y = THREE.MathUtils.damp(root.rotation.y, pointerX, 3.4, dt);
    root.rotation.x = THREE.MathUtils.damp(root.rotation.x, pointerY, 3.4, dt);
  });

  return (
    <group ref={rootRef}>
      {preset.shapes.map((shape, index) => (
        <OrganicTubeMesh
          key={shape.id}
          index={index}
          target={shape}
          theme={theme}
          useProjectTint={useProjectTint}
          projectColors={projectColors}
          reducedMotion={reducedMotion}
          isCompactViewport={isCompactViewport}
          isAssembled={isAssembled}
        />
      ))}
    </group>
  );
}

function StaticPastelFallback({ theme }: { theme: ThemeMode }) {
  const orb1 = theme === 'dark' ? '#142820' : '#0B4F3A';
  const orb2 = theme === 'dark' ? '#5E4018' : '#E8A33D';
  const orbOpacityClass = theme === 'dark' ? 'opacity-20' : 'opacity-10';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden no-print"
    >
      <div
        className={`absolute -left-16 -top-16 h-80 w-80 rounded-full blur-3xl transition-colors duration-500 ${orbOpacityClass}`}
        style={{ background: orb1 }}
      />
      <div
        className={`absolute -bottom-20 -right-12 h-96 w-96 rounded-full blur-3xl transition-colors duration-500 ${orbOpacityClass}`}
        style={{ background: orb2 }}
      />
    </div>
  );
}

export function PersistentShapeStage() {
  const pathname = usePathname();
  const {
    theme,
    isMenuOpen,
    heroHover,
    accentOverride,
    markSceneReady,
    prefersReducedMotion,
  } = usePortfolio();

  const webglAvailable = useSyncExternalStore<boolean | null>(
    subscribeNoop,
    getWebGLSnapshot,
    getServerNullSnapshot,
  );
  const eventRoot = useSyncExternalStore<HTMLElement | null>(
    subscribeNoop,
    getBodySnapshot,
    getServerNullSnapshot,
  );

  const activePreset = useMemo(
    () =>
      resolveScenePreset(pathname, {
        isMenuOpen,
        heroHover,
        accentOverride,
      }),
    [pathname, isMenuOpen, heroHover, accentOverride],
  );

  const useProjectTint = !isMenuOpen && pathname.startsWith('/work/') && Boolean(accentOverride);

  if (webglAvailable === false) {
    return <StaticPastelFallback theme={theme} />;
  }

  const effectiveCanvasOpacity =
    theme === 'light'
      ? activePreset.key === 'monogramDr'
        ? 0.72
        : activePreset.key === 'menu'
          ? 0.22
          : 0.11
      : activePreset.canvasOpacity;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 overflow-hidden no-print"
      style={{
        filter: activePreset.blurPx > 0 ? `blur(${activePreset.blurPx}px)` : 'blur(0px)',
        opacity: effectiveCanvasOpacity,
        transform: activePreset.blurPx > 0 ? 'scale(1.06)' : 'scale(1)',
        willChange: 'opacity, transform',
        transition:
          'filter 240ms ease-out, opacity 220ms ease-out, transform 260ms ease-out',
      }}
    >
      {webglAvailable === true && (
        <WebGLErrorBoundary
          onErrorReady={markSceneReady}
          fallback={<StaticPastelFallback theme={theme} />}
        >
          <Canvas
            dpr={[1, 1.35]}
            eventSource={eventRoot ?? undefined}
            eventPrefix="client"
            camera={{ position: [0, 0, 8.6], fov: 42 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          >
            <FirstFrameHandshake onReady={markSceneReady} />
            <ShiftingSceneCluster
              preset={activePreset}
              theme={theme}
              useProjectTint={useProjectTint}
              reducedMotion={prefersReducedMotion}
            />
          </Canvas>
        </WebGLErrorBoundary>
      )}
    </div>
  );
}
