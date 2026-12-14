"use client";

import { useProgress } from "@react-three/drei";

/** Top-edge loader line + corner status text. Lives in the lazy 3D chunk because it reads drei's loading store. */
export default function KalLoader({ hasModel }: { hasModel: boolean }) {
  const { progress, errors } = useProgress();
  // Nothing to download without a .glb (built-in model); a failed download also ends loading.
  const ready = !hasModel || progress >= 100 || errors.length > 0;
  return (
    <>
      <div aria-hidden className={`pointer-events-none fixed inset-x-0 top-0 z-[250] transition-opacity duration-700 ${ready ? "opacity-0" : "opacity-100"}`}>
        <div className="h-[2px] bg-[#ffb020] origin-left" style={{ transform: `scaleX(${progress / 100})` }} />
      </div>
      <div aria-hidden className={`pointer-events-none fixed inset-x-8 bottom-6 z-[250] flex justify-between font-mono text-[11px] uppercase leading-tight transition-opacity duration-700 ${ready ? "opacity-0" : "opacity-100"}`}>
        <span>System<br />initializing</span>
        <span className="text-right">Please<br />wait</span>
      </div>
    </>
  );
}
