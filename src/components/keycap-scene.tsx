"use client";

import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";

type Key = { letter: string; cap: string; legend: string };

// Alternating lilac and pink, a touch more saturated than Dusk lilac.
const LILAC = "#b39de8";
const PINK = "#dca4d8";
const INK = "#211a3d";
const KEYS: Key[] = [
  { letter: "j", cap: LILAC, legend: INK },
  { letter: "i", cap: PINK, legend: INK },
  { letter: "n", cap: LILAC, legend: INK },
  { letter: "g", cap: PINK, legend: INK },
];

const GAP = 1.2; // center-to-center spacing
const ROW_WIDTH = GAP * (KEYS.length - 1) + 1;
const BASE_TILT = 0.8; // tips key tops toward the camera
const PRESS_DEPTH = 0.14;

// Typing intro timings (ms).
const TYPE_START = 700;
const TYPE_STEP = 260;
const TYPE_HOLD = 150;

// Cherry-profile keycap: flat sides tapering steeply to a smaller top,
// crisp edges with small fillets, and a cylindrical dish scooped into the top.
const CAP_H = 0.55;
const TAPER = 0.66; // top width as a fraction of the base
const DISH = 0.06;
const FILLET = 0.05;

function smoothstep(a: number, b: number, x: number) {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

function jellyGeometry(
  w: number,
  h: number,
  r: number,
  dish: number,
  taper = TAPER,
) {
  // A finely subdivided box with every vertex pushed out to a rounded box,
  // so the flat faces have interior vertices that the dish can bend.
  const box = new THREE.BoxGeometry(w, h, w, 48, 20, 48);
  box.deleteAttribute("normal");
  box.deleteAttribute("uv");
  const g = mergeVertices(box);
  box.dispose();

  const inner = new THREE.Vector3(w / 2 - r, h / 2 - r, w / 2 - r);
  const v = new THREE.Vector3();
  const c = new THREE.Vector3();
  const pos = g.attributes.position;
  const halfTop = (w * taper) / 2;
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    c.copy(v).clamp(inner.clone().negate(), inner);
    v.sub(c).normalize().multiplyScalar(r).add(c);

    const s = 1 - (1 - taper) * ((v.y + h / 2) / h);
    v.x *= s;
    v.z *= s;
    const u = Math.min(1, Math.abs(v.x) / halfTop);
    v.y -= dish * (1 - u * u) * smoothstep(h / 2 - r, h / 2, v.y);
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  return g;
}

// The legend follows the dish so it sits flush on the curved top.
function legendGeometry(size: number) {
  const g = new THREE.PlaneGeometry(size, size, 24, 1);
  g.rotateX(-Math.PI / 2);
  const pos = g.attributes.position;
  const halfTop = TAPER / 2;
  for (let i = 0; i < pos.count; i++) {
    const u = Math.min(1, Math.abs(pos.getX(i)) / halfTop);
    pos.setY(i, CAP_H / 2 - DISH * (1 - u * u) + 0.004);
  }
  return g;
}

const shellGeo = jellyGeometry(1, CAP_H, FILLET, DISH);
const legendGeo = legendGeometry(0.42);

// A real keycap is a hollow shell: thin walls, a thicker top, and a stem.
// The cavity is inset from the shell so its walls stay parallel to the
// outside, and is drawn inside-out (BackSide) so only its far walls show.
const WALL = 0.08;
const ROOF = 0.16;
const CAVITY_H = CAP_H - ROOF;
const CAVITY_W = 1 - WALL * 2;
const CAVITY_TOP = 1 - (1 - TAPER) * (CAVITY_H / CAP_H) - WALL * 2;
const cavityGeo = jellyGeometry(
  CAVITY_W,
  CAVITY_H,
  0.04,
  0,
  CAVITY_TOP / CAVITY_W,
);
const CAVITY_Y = (CAVITY_H - CAP_H) / 2;
// The stem is kept short, standing on the cap's base, so there's a band of
// clear jelly between its top and the legend.
const STEM_H = 0.14;
const STEM_Y = (STEM_H - CAP_H) / 2;
const stemGeo = new THREE.CylinderGeometry(0.11, 0.11, STEM_H, 24);

function makeLegend(letter: string, color: string) {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;

  const draw = () => {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const family = getComputedStyle(document.body).fontFamily || "sans-serif";
    ctx.clearRect(0, 0, size, size);
    ctx.fillStyle = color;
    ctx.font = `600 ${size * 0.7}px ${family}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(letter, size / 2, size / 2 + size * 0.04);
    texture.needsUpdate = true;
  };

  draw();
  // Redraw once web fonts have loaded so the legend uses the site font.
  document.fonts?.ready.then(draw);
  return texture;
}

function Keycap({
  data,
  index,
  pressed,
  reducedMotion,
}: {
  data: Key;
  index: number;
  pressed: React.RefObject<boolean[]>;
  reducedMotion: React.RefObject<boolean>;
}) {
  const ref = useRef<THREE.Group>(null);
  const hovered = useRef(false);
  const legend = useMemo(() => makeLegend(data.letter, data.legend), [data]);
  // Surface tint is paler than the cap color; attenuation adds the rest.
  const tint = useMemo(
    () => new THREE.Color(data.cap).lerp(new THREE.Color("#ffffff"), 0.45),
    [data],
  );
  // Light scattered inside the plastic: a bright, milky version of the cap.
  const glow = useMemo(
    () => new THREE.Color(data.cap).lerp(new THREE.Color("#ffffff"), 0.4),
    [data],
  );

  // Jelly plastic scatters light, so it reads milky and gets denser (and
  // brighter) where the path through the plastic is longest: at grazing
  // angles (edges and fillets) and through the thick roof. Blend that
  // scattered glow over the clear refraction.
  const addScatter = (shader: THREE.WebGLProgramParametersWithUniforms) => {
    shader.uniforms.uGlow = { value: glow };
    shader.vertexShader = shader.vertexShader
      .replace("void main() {", "varying vec3 vCapPos;\nvoid main() {")
      .replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nvCapPos = position;",
      );
    shader.fragmentShader = shader.fragmentShader
      .replace(
        "void main() {",
        "uniform vec3 uGlow;\nvarying vec3 vCapPos;\nvoid main() {",
      )
      .replace(
        "#include <transmission_fragment>",
        `#include <transmission_fragment>
        // n and v come from transmission_fragment (world space).
        float graze = 1.0 - saturate( dot( n, v ) );
        // 0 low on the skirt, 1 at the top: the roof is the thickest plastic.
        float roof = smoothstep( -0.1, ${(CAP_H / 2).toFixed(3)}, vCapPos.y );
        float scatter = min( 0.06 + 0.24 * roof + 0.55 * pow( graze, 1.5 ), 0.8 );
        // Direct light (without albedo) so the milky glow still follows the lights.
        float shade = dot( reflectedLight.directDiffuse / max( diffuseColor.rgb, 0.001 ), vec3( 0.333 ) );
        totalDiffuse = mix( totalDiffuse, uGlow * ( 0.9 + 0.5 * shade ), scatter );
        // A brighter fresnel rim: light piped along the edges, as if lit from within.
        totalDiffuse += uGlow * 0.3 * pow( graze, 3.0 );`,
      );
  };

  useEffect(() => () => legend.dispose(), [legend]);

  useFrame(({ clock }, delta) => {
    const g = ref.current;
    if (!g) return;
    const t = clock.elapsedTime;
    const still = reducedMotion.current;
    const bob = still ? 0 : Math.sin(t * 1.1 + index * 0.9) * 0.06;
    const down = hovered.current || pressed.current[index] ? -PRESS_DEPTH : 0;
    const k = 1 - Math.exp(-delta * 16);
    g.position.y += (bob + down - g.position.y) * k;
    if (!still) g.rotation.z = Math.sin(t * 0.7 + index * 1.7) * 0.03;
  });

  const over = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    hovered.current = true;
  };
  const out = () => {
    hovered.current = false;
  };

  return (
    <group
      ref={ref}
      position={[(index - (KEYS.length - 1) / 2) * GAP, 0, 0]}
      onPointerOver={over}
      onPointerOut={out}
      onPointerDown={over}
      onPointerUp={out}
    >
      {/* Inner structure the jelly refracts into soft, blurred depth: a
          saturated hollow behind the walls and a short milky stem. */}
      <mesh geometry={cavityGeo} position={[0, CAVITY_Y, 0]}>
        <meshStandardMaterial
          color={data.cap}
          emissive={data.cap}
          emissiveIntensity={0.2}
          roughness={1}
          side={THREE.BackSide}
        />
      </mesh>
      <mesh geometry={stemGeo} position={[0, STEM_Y, 0]}>
        <meshBasicMaterial color={glow} />
      </mesh>
      {/* Translucent jelly shell. */}
      <mesh geometry={shellGeo}>
        <meshPhysicalMaterial
          color={tint}
          transmission={1}
          thickness={0.5}
          roughness={0.3}
          ior={1.4}
          attenuationColor={data.cap}
          attenuationDistance={0.8}
          clearcoat={0.6}
          clearcoatRoughness={0.14}
          iridescence={0.3}
          iridescenceIOR={1.3}
          onBeforeCompile={addScatter}
        />
      </mesh>
      <mesh geometry={legendGeo} renderOrder={2}>
        <meshBasicMaterial
          map={legend}
          transparent
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

function KeyRow({ playIntro }: { playIntro: boolean }) {
  const { viewport } = useThree();
  const pressed = useRef<boolean[]>(KEYS.map(() => false));
  const reducedMotion = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotion.current = mq.matches;
    const onPref = () => (reducedMotion.current = mq.matches);

    // Typing j, i, n or g presses the matching keycap.
    const setKey = (e: KeyboardEvent, down: boolean) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable]")) return;
      const i = KEYS.findIndex((k) => k.letter === e.key.toLowerCase());
      if (i !== -1) pressed.current[i] = down;
    };
    const onDown = (e: KeyboardEvent) => setKey(e, true);
    const onUp = (e: KeyboardEvent) => setKey(e, false);
    const onBlur = () => pressed.current.fill(false);

    mq.addEventListener("change", onPref);
    window.addEventListener("keydown", onDown);
    window.addEventListener("keyup", onUp);
    window.addEventListener("blur", onBlur);
    return () => {
      mq.removeEventListener("change", onPref);
      window.removeEventListener("keydown", onDown);
      window.removeEventListener("keyup", onUp);
      window.removeEventListener("blur", onBlur);
    };
  }, []);

  // Intro: "type" J-I-N-G once, as if the name is being typed out. Waits
  // until the loader starts lifting so it isn't played behind the cover.
  useEffect(() => {
    if (!playIntro || reducedMotion.current) return;
    const timers: number[] = [];
    KEYS.forEach((_, i) => {
      const at = TYPE_START + i * TYPE_STEP;
      timers.push(window.setTimeout(() => (pressed.current[i] = true), at));
      timers.push(
        window.setTimeout(() => (pressed.current[i] = false), at + TYPE_HOLD),
      );
    });
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [playIntro]);

  // Shrink the row to fit narrow screens.
  const scale = Math.min(1, viewport.width / (ROW_WIDTH + 0.8));

  return (
    <group scale={scale} rotation={[BASE_TILT, 0, 0]}>
      {KEYS.map((key, i) => (
        <Keycap
          key={key.letter}
          data={key}
          index={i}
          pressed={pressed}
          reducedMotion={reducedMotion}
        />
      ))}
    </group>
  );
}

// Soft studio reflections for the glossy jelly surface.
function StudioEnvironment() {
  const gl = useThree((state) => state.gl);
  const env = useMemo(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const texture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();
    return texture;
  }, [gl]);
  useEffect(() => () => env.dispose(), [env]);
  return <primitive object={env} attach="environment" />;
}

// Calls onReady once the first frame has been drawn: by then the shaders
// have compiled and the keycaps are on screen.
function ReadySignal({ onReady }: { onReady?: () => void }) {
  const frames = useRef(0);
  const callback = useRef(onReady);
  useEffect(() => {
    callback.current = onReady;
  }, [onReady]);
  // A frame's callback runs before it renders, so the second callback
  // follows the first drawn frame.
  useFrame(() => {
    if (frames.current++ === 1) callback.current?.();
  });
  return null;
}

// Reads a CSS color variable as a THREE.Color. A 2D canvas normalizes any
// CSS color syntax (hex, rgb, oklch) to sRGB pixels.
function cssColor(name: string, fallback: string) {
  const value = getComputedStyle(document.documentElement)
    .getPropertyValue(name)
    .trim();
  const ctx = document.createElement("canvas").getContext("2d");
  if (!value || !ctx) return new THREE.Color(fallback);
  ctx.fillStyle = value;
  ctx.fillRect(0, 0, 1, 1);
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
  return new THREE.Color().setRGB(r / 255, g / 255, b / 255, THREE.SRGBColorSpace);
}

export default function KeycapScene({
  onReady,
  playIntro = true,
}: {
  onReady?: () => void;
  playIntro?: boolean;
}) {
  // The page background, so the canvas blends in and the jelly refracts it.
  const background = useMemo(() => cssColor("--background", "#dfd8f2"), []);

  return (
    <Canvas
      flat
      scene={{ environmentIntensity: 0.35 }}
      dpr={[1, 2]}
      // Narrow FOV: the row fills a short, wide canvas with little perspective.
      camera={{ position: [0, 0, 5.6], fov: 20 }}
      gl={{ alpha: true, antialias: true }}
      style={{ width: "100%", height: "100%" }}
    >
      {/* Solid page color: the canvas blends in and the jelly refracts it. */}
      <color attach="background" args={[background]} />
      <StudioEnvironment />
      <ambientLight intensity={0.75} />
      <directionalLight position={[3, 5, 4]} intensity={0.75} />
      <directionalLight position={[-4, 2, 3]} intensity={0.25} color="#d0c8ef" />
      <KeyRow playIntro={playIntro} />
      <ReadySignal onReady={onReady} />
    </Canvas>
  );
}
