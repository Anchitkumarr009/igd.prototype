"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Grid, OrbitControls, useProgress } from "@react-three/drei";
import { Minus, Plus } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { KalModel, Lights } from "./KalScene";

type View = "reset" | "front" | "side" | "top";
type CommandInput = { type: View } | { type: "zoom"; factor: number };
type Command = CommandInput & { id: number };

// Camera positions around the model (the nose points toward -X, wings along Z).
const VIEWS: Record<View, [number, number, number]> = {
  reset: [5.5, 2.6, 6.5],
  front: [-8.5, 0.5, 0],
  side: [0, 0.6, 8.5],
  top: [0, 9.5, 0.01],
};
const MIN_DIST = 3;
const MAX_DIST = 14;

/** Moves the camera to a preset (or zooms) when a command arrives; any user drag cancels it. */
function CameraDirector({
  command,
  controls,
  reduced,
}: {
  command: Command | null;
  controls: React.RefObject<OrbitControlsImpl | null>;
  reduced: boolean;
}) {
  const { camera } = useThree();
  const goal = useRef<THREE.Vector3 | null>(null);
  const instant = useRef(false);

  useEffect(() => {
    if (!command) return;
    const c = controls.current;
    if (!c) return;
    if (command.type === "zoom") {
      const dir = camera.position.clone().sub(c.target);
      const dist = THREE.MathUtils.clamp(dir.length() * command.factor, MIN_DIST, MAX_DIST);
      goal.current = c.target.clone().add(dir.setLength(dist));
    } else {
      goal.current = new THREE.Vector3(...VIEWS[command.type]);
    }
    instant.current = reduced;
  }, [command, controls, camera, reduced]);

  useFrame(() => {
    const g = goal.current;
    if (!g) return;
    if (instant.current) camera.position.copy(g);
    else camera.position.lerp(g, 0.12);
    controls.current?.update();
    if (camera.position.distanceTo(g) < 0.01) {
      camera.position.copy(g);
      goal.current = null;
    }
  });
  return null;
}

function LoadingIndicator({ hasModel }: { hasModel: boolean }) {
  const { progress, errors } = useProgress();
  const done = !hasModel || progress >= 100 || errors.length > 0;
  return (
    <div
      role="status"
      aria-live="polite"
      className={`pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 bg-black/60 transition-opacity duration-500 ${done ? "opacity-0" : "opacity-100"}`}
    >
      <span className="font-mono text-[11px] uppercase tracking-widest text-white/70">Loading 3D model {Math.round(progress)}%</span>
      <span className="h-px w-40 bg-white/15">
        <span className="block h-full origin-left bg-white" style={{ transform: `scaleX(${progress / 100})` }} />
      </span>
    </div>
  );
}

const btn =
  "min-h-10 px-3 sm:px-4 border border-white/20 bg-black/50 backdrop-blur text-[11px] font-semibold uppercase tracking-wider text-white hover:bg-white hover:text-black transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export default function ProductViewer({ name, modelUrl }: { name: string; modelUrl: string | null }) {
  const controls = useRef<OrbitControlsImpl>(null);
  const [command, setCommand] = useState<Command | null>(null);
  const [reduced, setReduced] = useState(false);
  const [failed, setFailed] = useState(false);
  const counter = useRef(0);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const upd = () => setReduced(mq.matches);
    upd();
    mq.addEventListener("change", upd);
    return () => mq.removeEventListener("change", upd);
  }, []);

  const send = (c: CommandInput) => {
    if (controls.current) controls.current.autoRotate = false; // pressing a button counts as interaction
    setCommand({ ...c, id: ++counter.current });
  };
  const illustrative = !modelUrl || failed;

  return (
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,#161b24_0%,#07090d_70%)]">
      <Canvas
        aria-hidden
        dpr={[1, 1.75]}
        camera={{ fov: 32, near: 0.1, far: 100, position: VIEWS.reset }}
        gl={{ antialias: true, alpha: true }}
        style={{ touchAction: "none" }}
      >
        <Lights />
        <KalModel modelUrl={modelUrl} onFail={() => setFailed(true)} />
        <ContactShadows position={[0, -0.55, 0]} opacity={0.55} scale={12} blur={2.6} far={2.2} resolution={512} color="#000000" />
        <Grid
          position={[0, -0.56, 0]}
          args={[40, 40]}
          infiniteGrid
          cellSize={0.5}
          sectionSize={2.5}
          cellThickness={0.35}
          sectionThickness={0.7}
          cellColor="#1d222b"
          sectionColor="#2f3744"
          fadeDistance={20}
          fadeStrength={1.8}
        />
        <OrbitControls
          ref={controls}
          makeDefault
          enablePan={false}
          enableZoom={false} // zoom only via the +/- buttons so the page keeps scrolling over the viewer
          enableDamping
          dampingFactor={0.07}
          rotateSpeed={0.8}
          autoRotate={!reduced}
          autoRotateSpeed={0.6}
          onStart={() => {
            if (controls.current) controls.current.autoRotate = false;
          }}
        />
        <CameraDirector command={command} controls={controls} reduced={reduced} />
      </Canvas>

      <LoadingIndicator hasModel={!!modelUrl} />

      {illustrative && (
        <span className="absolute left-4 top-4 z-10 border border-white/25 bg-black/50 px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-white/80">
          Illustrative model
        </span>
      )}
      <span className="pointer-events-none absolute right-4 top-4 z-10 hidden font-mono text-[10px] uppercase tracking-widest text-white/45 sm:block">
        Drag to rotate
      </span>

      <div className="absolute inset-x-3 bottom-3 z-10 flex flex-wrap items-center justify-between gap-2 sm:inset-x-5 sm:bottom-5">
        <div role="group" aria-label={`${name} camera views`} className="flex flex-wrap gap-2">
          <button type="button" className={btn} onClick={() => send({ type: "reset" })}>Reset view</button>
          <button type="button" className={btn} onClick={() => send({ type: "front" })}>Front</button>
          <button type="button" className={btn} onClick={() => send({ type: "side" })}>Side</button>
          <button type="button" className={btn} onClick={() => send({ type: "top" })}>Top</button>
        </div>
        <div role="group" aria-label="Zoom" className="flex gap-2">
          <button type="button" className={`${btn} px-3`} aria-label="Zoom out" onClick={() => send({ type: "zoom", factor: 1.25 })}>
            <Minus size={16} aria-hidden />
          </button>
          <button type="button" className={`${btn} px-3`} aria-label="Zoom in" onClick={() => send({ type: "zoom", factor: 0.8 })}>
            <Plus size={16} aria-hidden />
          </button>
        </div>
      </div>
    </div>
  );
}
