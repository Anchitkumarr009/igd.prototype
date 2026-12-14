"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, OrbitControls, useGLTF } from "@react-three/drei";
import { Component, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

/* ------------------------------------------------------------------ */
/* Tunable values (also documented in src/components/kal/README.md)    */
/* ------------------------------------------------------------------ */

export type Keyframe = { p: number; pos: [number, number, number]; look: [number, number, number] };

/** Camera path. p = scroll progress (0..1). Eased between neighbours. */
export const KEYFRAMES: Keyframe[] = [
  { p: 0.0, pos: [0, 0.4, 7.5], look: [0, 0, 0] }, // wide shot
  { p: 0.33, pos: [6.5, 0.6, 2.5], look: [0, 0, 0] }, // side profile
  { p: 0.66, pos: [-2.4, 0.5, 3.0], look: [-1.3, 0, 0] }, // nose close-up
  { p: 1.0, pos: [0, 6.8, 1.0], look: [0, 0, 0] }, // top-down
];
/** Fewer keyframes on small screens. */
export const MOBILE_KEYFRAMES: Keyframe[] = [KEYFRAMES[0], KEYFRAMES[1], KEYFRAMES[3]];

export const ROTATION_Y: [number, number] = [-0.6, 0.8]; // radians at p=0 and p=1
export const SMOOTHING = 0.08; // lerp factor toward the real scroll progress
export const MODEL_SIZE = 4; // model is auto-fitted to this many world units wide

/** Model-space points that hotspot rings are pinned to, plus the progress range where each is visible. */
export const HOTSPOTS = [
  { point: [-1.3, 0.27, 0.0] as [number, number, number], range: [0.05, 0.4] as [number, number] }, // nose flag
  { point: [0.7, 0.12, -1.0] as [number, number, number], range: [0.3, 0.7] as [number, number] }, // KAL wing marking
  { point: [1.65, 0.0, 0.0] as [number, number, number], range: [0.6, 0.95] as [number, number] }, // engine / propeller
];

const ease = (t: number) => t * t * (3 - 2 * t); // smoothstep

/* ------------------------------------------------------------------ */
/* Model                                                                */
/* ------------------------------------------------------------------ */

function GlbModel({ url }: { url: string }) {
  const { scene } = useGLTF(url, true); // true = Draco decoder
  const fitted = useMemo(() => {
    const root = scene.clone(true);
    const box = new THREE.Box3().setFromObject(root);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const s = MODEL_SIZE / Math.max(size.x, size.y, size.z || 1);
    root.position.sub(center);
    const wrap = new THREE.Group();
    wrap.add(root);
    wrap.scale.setScalar(s);
    wrap.rotation.y = Math.PI / 2; // KAL_UAV.glb has its nose on -Z; the scene expects the nose on -X
    return wrap;
  }, [scene]);

  useEffect(
    () => () => {
      fitted.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose?.();
      });
    },
    [fitted],
  );
  return <primitive object={fitted} />;
}

/**
 * Built-in stand-in for kal.glb: a delta-wing loitering munition made from primitives
 * (fuselage, delta wing, two winglets, pusher propeller). Used when the .glb is missing or fails to load.
 */
function ProceduralKal() {
  const prop = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (prop.current) prop.current.rotation.x += dt * 40;
  });

  const fuselage = useMemo(() => {
    const profile = [
      [0, 0], [0.06, 0.12], [0.15, 0.3], [0.18, 0.6], [0.17, 1.4], [0.13, 2.2], [0.09, 3.0], [0.07, 3.3],
    ].map(([r, y]) => new THREE.Vector2(r, y));
    const g = new THREE.LatheGeometry(profile, 32);
    g.rotateZ(-Math.PI / 2); // lathe height axis -> +x
    g.translate(-1.8, 0, 0); // nose at x = -1.8
    return g;
  }, []);

  const wing = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-0.7, 0);
    shape.lineTo(1.25, -1.55);
    shape.lineTo(1.25, 1.55);
    shape.closePath();
    const g = new THREE.ExtrudeGeometry(shape, { depth: 0.05, bevelEnabled: false });
    g.rotateX(Math.PI / 2); // shape y -> world z
    g.translate(0, 0.025, 0);
    return g;
  }, []);

  const skin = useMemo(() => new THREE.MeshStandardMaterial({ color: "#16181c", roughness: 0.55, metalness: 0.35 }), []);
  const trim = useMemo(() => new THREE.MeshStandardMaterial({ color: "#d9dde3", roughness: 0.4, metalness: 0.2 }), []);

  useEffect(
    () => () => {
      fuselage.dispose();
      wing.dispose();
      skin.dispose();
      trim.dispose();
    },
    [fuselage, wing, skin, trim],
  );

  return (
    <group rotation={[0, 0, 0]}>
      <mesh geometry={fuselage} material={skin} />
      <mesh geometry={wing} material={skin} />
      {/* nose band */}
      <mesh position={[-1.15, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={trim}>
        <torusGeometry args={[0.18, 0.012, 8, 48]} />
      </mesh>
      {/* winglets */}
      {[-1, 1].map((side) => (
        <mesh key={side} position={[1.05, 0.2, side * 1.55]} rotation={[side * 0.18, 0, 0]} material={skin}>
          <boxGeometry args={[0.4, 0.55, 0.04]} />
        </mesh>
      ))}
      {/* pusher propeller */}
      <group ref={prop} position={[1.58, 0, 0]}>
        <mesh material={trim}>
          <boxGeometry args={[0.02, 0.04, 0.9]} />
        </mesh>
        <mesh material={trim} rotation={[Math.PI / 2, 0, 0]}>
          <boxGeometry args={[0.02, 0.04, 0.9]} />
        </mesh>
      </group>
    </group>
  );
}

/** If the .glb throws while loading or parsing, show the built-in model instead of crashing the scene. */
class ModelBoundary extends Component<{ children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? <ProceduralKal /> : this.props.children;
  }
}

function KalModel({ modelUrl }: { modelUrl: string | null }) {
  if (!modelUrl) return <ProceduralKal />;
  return (
    <ModelBoundary>
      <GlbModel url={modelUrl} />
    </ModelBoundary>
  );
}

/* ------------------------------------------------------------------ */
/* Rig: camera path, model rotation, hotspot projection                 */
/* ------------------------------------------------------------------ */

function Rig({
  progress,
  keyframes,
  hotspotEls,
  showHotspots,
  children,
}: {
  progress: React.RefObject<number>;
  keyframes: Keyframe[];
  hotspotEls: React.RefObject<(HTMLElement | null)[]>;
  showHotspots: boolean;
  children: React.ReactNode;
}) {
  const group = useRef<THREE.Group>(null);
  const smooth = useRef(0);
  const { camera, size } = useThree();
  const tmpPos = useMemo(() => new THREE.Vector3(), []);
  const tmpLook = useMemo(() => new THREE.Vector3(), []);
  const tmpPoint = useMemo(() => new THREE.Vector3(), []);

  useFrame(() => {
    smooth.current += (progress.current - smooth.current) * SMOOTHING;
    const p = THREE.MathUtils.clamp(smooth.current, 0, 1);

    // find the surrounding keyframes
    let i = 0;
    while (i < keyframes.length - 2 && p > keyframes[i + 1].p) i++;
    const a = keyframes[i];
    const b = keyframes[i + 1];
    const t = ease(THREE.MathUtils.clamp((p - a.p) / (b.p - a.p), 0, 1));
    tmpPos.set(...a.pos).lerp(tmpPoint.set(...b.pos), t);
    tmpLook.set(...a.look).lerp(tmpPoint.set(...b.look), t);
    camera.position.copy(tmpPos);
    camera.lookAt(tmpLook);

    if (group.current) group.current.rotation.y = THREE.MathUtils.lerp(ROTATION_Y[0], ROTATION_Y[1], p);

    if (showHotspots && group.current) {
      group.current.updateWorldMatrix(true, false);
      HOTSPOTS.forEach((h, idx) => {
        const el = hotspotEls.current?.[idx];
        if (!el) return;
        const [from, to] = h.range;
        const fade = Math.min(ease(THREE.MathUtils.clamp((p - from) / 0.06, 0, 1)), ease(THREE.MathUtils.clamp((to - p) / 0.06, 0, 1)));
        tmpPoint.set(...h.point).applyMatrix4(group.current!.matrixWorld).project(camera);
        const behind = tmpPoint.z > 1;
        const x = (tmpPoint.x * 0.5 + 0.5) * size.width;
        const y = (-tmpPoint.y * 0.5 + 0.5) * size.height;
        el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
        el.style.opacity = behind ? "0" : String(fade);
      });
    }
  });

  return <group ref={group}>{children}</group>;
}

function Lights() {
  return (
    <>
      <ambientLight intensity={0.15} />
      <directionalLight position={[5, 6, 4]} intensity={1.6} color="#ffffff" /> {/* soft key */}
      <directionalLight position={[-6, 2, -5]} intensity={2.2} color="#8fb4ff" /> {/* rim */}
      {/* Procedural low-intensity environment: no network fetch */}
      <Environment resolution={64} environmentIntensity={0.35}>
        <Lightformer form="rect" intensity={2} position={[0, 5, 0]} scale={[8, 2, 1]} rotation-x={Math.PI / 2} />
        <Lightformer form="rect" intensity={1} position={[-5, 1, -2]} scale={[6, 2, 1]} />
      </Environment>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Scroll-driven scene                                                  */
/* ------------------------------------------------------------------ */

export default function KalScene({
  progress,
  active,
  modelUrl,
  hotspotEls,
  mobile,
}: {
  progress: React.RefObject<number>;
  /** false pauses rendering (canvas off screen). */
  active: boolean;
  modelUrl: string | null;
  hotspotEls: React.RefObject<(HTMLElement | null)[]>;
  mobile: boolean;
}) {
  return (
    <Canvas
      aria-hidden
      dpr={[1, 2]}
      frameloop={active ? "always" : "never"}
      camera={{ fov: 35, near: 0.1, far: 100, position: KEYFRAMES[0].pos }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="!absolute inset-0"
    >
      <Lights />
      <Rig progress={progress} keyframes={mobile ? MOBILE_KEYFRAMES : KEYFRAMES} hotspotEls={hotspotEls} showHotspots={!mobile}>
        <KalModel modelUrl={modelUrl} />
      </Rig>
    </Canvas>
  );
}

/* ------------------------------------------------------------------ */
/* Full-screen interactive viewer (OrbitControls)                       */
/* ------------------------------------------------------------------ */

export function KalViewer({ modelUrl }: { modelUrl: string | null }) {
  return (
    <Canvas aria-hidden dpr={[1, 2]} camera={{ fov: 35, position: [0, 0.6, 7] }} gl={{ antialias: true, alpha: true }}>
      <Lights />
      <KalModel modelUrl={modelUrl} />
      <OrbitControls enablePan={false} enableDamping minDistance={3} maxDistance={12} />
    </Canvas>
  );
}
