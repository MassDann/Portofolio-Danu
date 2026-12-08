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

    // Satin-wet specular pinprick highlight + luminous soft pastel matcap shading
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
 * C1-continuous hemispherical end-caps so there is zero visible seam or crease
 * between the cylindrical body and rounded ends.
 */
function createSeamlessRoundedTubeGeometry(
  curve: THREE.CatmullRomCurve3,
  radius: number,
  tubularSegments = 76,
  radialSegments = 36,
  capRings = 14,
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

  // Start hemispherical dome (phi from PI/2 down to ~0, excluding 0 which body starts with)
  const startPoint = curve.getPointAt(0);
  const startT = frames.tangents[0];
  const startN = frames.normals[0];
  const startB = frames.binormals[0];

  for (let i = 0; i < capRings; i++) {
    const frac = i / capRings; // 0 at pole -> approaching 1 at seam
    const phi = (1 - frac) * (Math.PI / 2);
    const ringRadius = radius * Math.cos(phi);
    const axialOffset = -radius * Math.sin(phi);
    pushRing(
      startPoint,
      startN,
      startB,
      startT,
      ringRadius,
      axialOffset,
      -Math.sin(phi),
      Math.cos(phi),
      0,
    );
  }

  // Main continuous tube body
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

  // End hemispherical dome (phi from >0 up to PI/2)
  const endPoint = curve.getPointAt(1);
  const endT = frames.tangents[tubularSegments];
  const endN = frames.normals[tubularSegments];
  const endB = frames.binormals[tubularSegments];

  for (let i = 1; i <= capRings; i++) {
    const frac = i / capRings;
    const phi = frac * (Math.PI / 2);
    const ringRadius = radius * Math.cos(phi);
    const axialOffset = radius * Math.sin(phi);
    pushRing(
      endPoint,
      endN,
      endB,
      endT,
      ringRadius,
      axialOffset,
      Math.sin(phi),
      Math.cos(phi),
      1,
    );
  }

  // Stitch triangle strip indices across all rings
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

function buildOrganicGeometry(kind: OrganicShapeKind): THREE.BufferGeometry {
  if (kind === 'orb') {
    return new THREE.SphereGeometry(0.84, 56, 56);
  }

  // Smooth circular/sinusoidal control points prevent any boxy corners or bends
  let points: THREE.Vector3[];
  let radius: number;

  switch (kind) {
    case 'sWave': {
      // Fluid graceful S-wave ribbon
      points = Array.from({ length: 9 }, (_, i) => {
        const t = i / 8;
        const x = (t - 0.5) * 3.1;
        const y = Math.sin(t * Math.PI * 2 - Math.PI * 0.45) * 0.44;
        const z = Math.cos(t * Math.PI * 2) * 0.1;
        return new THREE.Vector3(x, y, z);
      });
      radius = 0.41;
      break;
    }
    case 'uArchWide': {
      // Smooth wide circular U-arch (200-degree horseshoe)
      points = Array.from({ length: 11 }, (_, i) => {
        const angle = -Math.PI * 0.08 - (i / 10) * Math.PI * 0.84;
        return new THREE.Vector3(
          Math.cos(angle) * 1.15,
          Math.sin(angle) * 1.05 + 0.35,
          Math.sin(angle * 2) * 0.06,
        );
      });
      radius = 0.43;
      break;
    }
    case 'cArc': {
      // Soft sweeping rainbow arc (155 degrees)
      points = Array.from({ length: 9 }, (_, i) => {
        const angle = Math.PI * 0.92 - (i / 8) * Math.PI * 0.84;
        return new THREE.Vector3(
          Math.cos(angle) * 1.25,
          Math.sin(angle) * 1.1 - 0.35,
          Math.cos(angle) * 0.06,
        );
      });
      radius = 0.45;
      break;
    }
    case 'uLoopDeep': {
      // Deep continuous U-loop (230-degree smooth circular curve)
      points = Array.from({ length: 13 }, (_, i) => {
        const angle = Math.PI * 0.14 - (i / 12) * Math.PI * 1.28;
        return new THREE.Vector3(
          Math.cos(angle) * 1.08,
          Math.sin(angle) * 1.12 + 0.08,
          Math.sin(angle) * 0.07,
        );
      });
      radius = 0.44;
      break;
    }
  }

  const curve = new THREE.CatmullRomCurve3(points, false, 'centripetal');
  return createSeamlessRoundedTubeGeometry(curve, radius, 80, 36, 14);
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
  sWave: ['#eaf8a8', '#96f6d8'],
  orb: ['#a8f0d8', '#f4bccb'],
  uArchWide: ['#f7bec9', '#f4f6a8'],
  cArc: ['#a8baf7', '#f3bcd5'],
  uLoopDeep: ['#86f5e0', '#a6c2f9'],
};

const GEOMETRY_CACHE = new Map<OrganicShapeKind, THREE.BufferGeometry>();

function getSharedOrganicGeometry(kind: OrganicShapeKind): THREE.BufferGeometry {
  const cached = GEOMETRY_CACHE.get(kind);
  if (cached) return cached;
  const created = buildOrganicGeometry(kind);
  GEOMETRY_CACHE.set(kind, created);
  return created;
}

function OrganicTubeMesh({
  target,
  theme,
  useProjectTint,
  projectColors,
  reducedMotion,
  isCompactViewport,
  index,
}: {
  target: OrganicShapeTarget;
  theme: ThemeMode;
  useProjectTint: boolean;
  projectColors: readonly [string, string];
  reducedMotion: boolean;
  isCompactViewport: boolean;
  index: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const initializedRef = useRef(false);
  const spinImpulseRef = useRef(0);
  const hoveredRef = useRef(false);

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
        uWobble: { value: 0.2 },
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

    // Initialize transform once on first frame so React re-renders never teleport the mesh
    if (!initializedRef.current) {
      initializedRef.current = true;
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

    mat.uniforms.uTime.value = reducedMotion ? 0 : elapsed;
    mat.uniforms.uWobble.value = reducedMotion ? 0 : 0.2;
    mat.uniforms.uGlossBoost.value = theme === 'dark' ? 1.15 : 0.95;

    const nextOpacity = THREE.MathUtils.damp(
      mat.uniforms.uOpacity.value as number,
      target.opacity,
      4.5,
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
    const idleRotZ = reducedMotion
      ? 0
      : Math.cos(elapsed * 0.42 + index * 1.1) * 0.07;

    spinImpulseRef.current = THREE.MathUtils.damp(spinImpulseRef.current, 0, 3.0, dt);

    const glideLambda = reducedMotion ? 16 : 4.2;
    mesh.position.x = THREE.MathUtils.damp(mesh.position.x, posX, glideLambda, dt);
    mesh.position.y = THREE.MathUtils.damp(mesh.position.y, posY + idleY, glideLambda, dt);
    mesh.position.z = THREE.MathUtils.damp(mesh.position.z, posZ, glideLambda, dt);

    mesh.rotation.x = THREE.MathUtils.damp(
      mesh.rotation.x,
      target.rotation[0] + spinImpulseRef.current * 0.4,
      glideLambda,
      dt,
    );
    mesh.rotation.y = THREE.MathUtils.damp(
      mesh.rotation.y,
      target.rotation[1] + spinImpulseRef.current,
      glideLambda,
      dt,
    );
    mesh.rotation.z = THREE.MathUtils.damp(
      mesh.rotation.z,
      target.rotation[2] + idleRotZ,
      glideLambda,
      dt,
    );

    const hoverBoost = hoveredRef.current && !reducedMotion ? 1.06 : 1.0;
    const nextScale = THREE.MathUtils.damp(
      mesh.scale.x,
      target.scale * compactScale * hoverBoost,
      5.0,
      dt,
    );
    mesh.scale.setScalar(nextScale);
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
  const projectColors = useMemo<readonly [string, string]>(
    () => [preset.primaryAccent, preset.secondaryAccent],
    [preset.primaryAccent, preset.secondaryAccent],
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);

    const camX = THREE.MathUtils.damp(
      state.camera.position.x,
      preset.cameraPosition[0],
      3.4,
      dt,
    );
    const camY = THREE.MathUtils.damp(
      state.camera.position.y,
      preset.cameraPosition[1],
      3.4,
      dt,
    );
    const camZ = THREE.MathUtils.damp(
      state.camera.position.z,
      preset.cameraPosition[2],
      3.4,
      dt,
    );
    state.camera.position.set(camX, camY, camZ);

    const root = rootRef.current;
    if (!root) return;

    const pointerX = reducedMotion ? 0 : state.pointer.x * 0.2;
    const pointerY = reducedMotion ? 0 : -state.pointer.y * 0.14;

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
        />
      ))}
    </group>
  );
}

function StaticPastelFallback({ preset, theme }: { preset: ScenePreset; theme: ThemeMode }) {
  const orb1 = theme === 'dark' ? '#3a3a48' : preset.primaryAccent;
  const orb2 = theme === 'dark' ? '#2e2e3a' : preset.secondaryAccent;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden no-print"
    >
      <div
        className="absolute -left-16 -top-16 h-80 w-80 rounded-full opacity-55 blur-3xl transition-colors duration-700"
        style={{ background: orb1 }}
      />
      <div
        className="absolute -bottom-20 -right-12 h-96 w-96 rounded-full opacity-55 blur-3xl transition-colors duration-700"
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
    return <StaticPastelFallback preset={activePreset} theme={theme} />;
  }

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 overflow-hidden no-print"
      style={{
        filter: activePreset.blurPx > 0 ? `blur(${activePreset.blurPx}px)` : 'blur(0px)',
        opacity: activePreset.canvasOpacity,
        transform: activePreset.blurPx > 0 ? 'scale(1.08)' : 'scale(1)',
        transition:
          'filter 650ms cubic-bezier(0.22, 1, 0.36, 1), opacity 550ms ease, transform 650ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      {webglAvailable === true && (
        <WebGLErrorBoundary
          onErrorReady={markSceneReady}
          fallback={<StaticPastelFallback preset={activePreset} theme={theme} />}
        >
          <Canvas
            dpr={[1, 1.75]}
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
