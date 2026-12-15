"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

// The 3D code (three, r3f, drei) is only downloaded once the viewer is near the screen.
const ProductViewer = dynamic(() => import("./ProductViewer"), { ssr: false });

/**
 * Server-rendered frame with the static cutout; swaps in the interactive 3D viewer on the client
 * when WebGL is available and the frame scrolls near the viewport. Without JavaScript or WebGL
 * the cutout simply stays.
 */
export function ProductViewerShell({
  name,
  cutout,
  alt,
  modelUrl,
}: {
  name: string;
  cutout: string;
  alt: string;
  modelUrl: string | null;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [webgl, setWebgl] = useState(false);

  useEffect(() => {
    const detect = () => {
      const c = document.createElement("canvas");
      setWebgl(!!(c.getContext("webgl2") || c.getContext("webgl")));
    };
    detect();
    const el = frame.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={frame}
      role="region"
      aria-label={`${name} 3D viewer`}
      className="relative h-[62vh] min-h-[380px] max-h-[760px] w-full overflow-hidden border border-white/10 bg-[radial-gradient(ellipse_at_50%_35%,#161b24_0%,#07090d_70%)] md:h-[72vh]"
    >
      <Image src={cutout} alt={alt} fill priority sizes="100vw" className="object-contain p-6 sm:p-12" />
      {near && webgl && <ProductViewer name={name} modelUrl={modelUrl} />}
    </div>
  );
}
