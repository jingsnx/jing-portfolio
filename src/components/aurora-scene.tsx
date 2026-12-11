"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

export type AuroraSceneProps = {
  colors?: string[];
  /** Drift speed multiplier. */
  speed?: number;
  /** Peak opacity of the blobs (0..1). */
  intensity?: number;
};

const BLOBS = [
  { base: [0.22, 0.32], radius: 0.44, ax: 0.11, ay: 0.09, fx: 0.24, fy: 0.31, phase: 0.0, depth: 0.13 },
  { base: [0.80, 0.26], radius: 0.38, ax: 0.10, ay: 0.11, fx: 0.21, fy: 0.27, phase: 1.7, depth: -0.11 },
  { base: [0.66, 0.74], radius: 0.42, ax: 0.13, ay: 0.10, fx: 0.18, fy: 0.23, phase: 3.1, depth: 0.10 },
  { base: [0.34, 0.70], radius: 0.36, ax: 0.09, ay: 0.12, fx: 0.27, fy: 0.19, phase: 4.5, depth: -0.14 },
  { base: [0.52, 0.46], radius: 0.32, ax: 0.12, ay: 0.08, fx: 0.23, fy: 0.29, phase: 5.8, depth: 0.07 },
];
const N = BLOBS.length;

const DEFAULT_COLORS = ["#96a6dc", "#b5a2e0", "#dfa6cb", "#5d4f9e", "#d0c8ef"];

function hexToVec3(hex: string) {
  const n = parseInt(hex.replace("#", ""), 16);
  return new THREE.Vector3(
    ((n >> 16) & 255) / 255,
    ((n >> 8) & 255) / 255,
    (n & 255) / 255,
  );
}

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  precision highp float;

  varying vec2 vUv;

  #define N ${N}
  uniform vec2 uResolution;
  uniform vec2 uPositions[N];
  uniform vec3 uColors[N];
  uniform float uRadii[N];
  uniform float uIntensity;

  void main() {
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 p = vec2(vUv.x * aspect, vUv.y);

    float field = 0.0;
    vec3 col = vec3(0.0);
    for (int i = 0; i < N; i++) {
      vec2 d = p - uPositions[i];
      float r = uRadii[i];
      float w = (r * r) / (dot(d, d) + 0.0008);
      field += w;
      col += uColors[i] * w;
    }
    col /= max(field, 0.0001);

    float alpha = smoothstep(0.55, 1.5, field) * uIntensity;
    gl_FragColor = vec4(col, alpha);
  }
`;

function AuroraMesh({
  colors = DEFAULT_COLORS,
  speed = 0.8,
  intensity = 0.85,
}: AuroraSceneProps) {
  const { size } = useThree();
  const time = useRef(0);
  const mouse = useRef(new THREE.Vector2(0, 0));
  const mouseTarget = useRef(new THREE.Vector2(0, 0));
  const reducedMotion = useRef(false);
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  // Initial values only. Per-frame updates go through materialRef, since
  // React treats values returned from useMemo as read-only.
  const uniforms = useMemo(
    () => ({
      uResolution: { value: new THREE.Vector2(1, 1) },
      uPositions: { value: BLOBS.map(() => new THREE.Vector2()) },
      uColors: { value: BLOBS.map(() => new THREE.Vector3()) },
      uRadii: { value: BLOBS.map((b) => b.radius) },
      uIntensity: { value: 0 },
    }),
    [],
  );

  const colorVecs = useMemo(
    () => BLOBS.map((_, i) => hexToVec3(colors[i % colors.length])),
    [colors],
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotion.current = mq.matches;
    const onPref = () => (reducedMotion.current = mq.matches);
    const onMove = (e: PointerEvent) => {
      mouseTarget.current.set(
        (e.clientX / window.innerWidth) * 2 - 1,
        -((e.clientY / window.innerHeight) * 2 - 1),
      );
    };
    mq.addEventListener("change", onPref);
    window.addEventListener("pointermove", onMove);
    return () => {
      mq.removeEventListener("change", onPref);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  useFrame((_, delta) => {
    const u = materialRef.current?.uniforms;
    if (!u) return;

    if (!reducedMotion.current) time.current += delta * speed;
    mouse.current.lerp(mouseTarget.current, 0.05);

    const aspect = size.width / Math.max(size.height, 1);
    const t = time.current;
    const positions = u.uPositions.value as THREE.Vector2[];
    for (let i = 0; i < N; i++) {
      const b = BLOBS[i];
      const x = b.base[0] + b.ax * Math.sin(t * b.fx + b.phase);
      const y = b.base[1] + b.ay * Math.cos(t * b.fy + b.phase * 1.3);
      positions[i].set(
        (x + mouse.current.x * b.depth) * aspect,
        y + mouse.current.y * b.depth,
      );
    }
    u.uResolution.value.set(size.width, size.height);
    (u.uColors.value as THREE.Vector3[]).forEach((v, i) => v.copy(colorVecs[i]));
    u.uIntensity.value = intensity;
  });

  return (
    <mesh>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
      />
    </mesh>
  );
}

export default function AuroraScene(props: AuroraSceneProps) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: false }}
      style={{ width: "100%", height: "100%" }}
    >
      <AuroraMesh {...props} />
    </Canvas>
  );
}
