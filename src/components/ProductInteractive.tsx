"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import type { Product } from "@/data/site";

// Marker positions (percent of the image box). Labels come from the product's own data.
const spots = [
  { left: "28%", top: "62%" },
  { left: "50%", top: "48%" },
  { left: "74%", top: "36%" },
];

export function ProductInteractive({ product }: { product: Product }) {
  const [active, setActive] = useState<number | null>(null);
  const [open, setOpen] = useState(false);

  const items = [
    { label: "Platform", value: product.tag },
    ...product.specs,
  ];

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const stage = (
    <div className="relative w-full aspect-[3/2]">
      <Image
        src={product.cutout ?? product.image}
        alt={product.imageAlt}
        fill
        sizes="(min-width: 1024px) 60vw, 100vw"
        priority
        className={product.cutout ? "object-contain" : "object-cover [mask-image:radial-gradient(ellipse_at_center,#000_45%,transparent_75%)]"}
      />
      {spots.map((s, i) => (
        <button
          key={i}
          type="button"
          onClick={() => setActive(active === i ? null : i)}
          aria-label={`${items[i].label}: ${items[i].value}`}
          aria-pressed={active === i}
          className="absolute -translate-x-1/2 -translate-y-1/2 size-9 rounded-full border border-white/80 flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          style={{ left: s.left, top: s.top }}
        >
          <span className="size-2 rounded-full bg-white animate-pulse" />
          {active === i && (
            <span className="absolute left-1/2 top-full mt-3 -translate-x-1/2 whitespace-nowrap bg-white text-black px-3 py-2 text-left z-20">
              <span className="block font-mono text-[10px] uppercase text-black/60">{items[i].label}</span>
              <span className="block text-sm font-semibold">{items[i].value}</span>
            </span>
          )}
        </button>
      ))}
    </div>
  );

  return (
    <section id="visual" className="relative bg-black scroll-mt-16 h-[calc(100vh-4rem)] min-h-[620px] overflow-hidden">
      {/* corner labels */}
      <span className="absolute left-8 top-8 z-10 font-mono text-[11px] uppercase leading-[1.1]">System<br />online</span>
      <span className="absolute right-8 top-8 z-10 font-mono text-[11px] uppercase leading-[1.1] text-right">3D<br />Interact</span>

      {/* headline: sits behind the product so the product overlaps it */}
      <h2 className="absolute inset-x-0 top-8 text-center font-sans font-bold uppercase tracking-[-0.05em] leading-none text-[clamp(3rem,8vw,8rem)] whitespace-nowrap">
        Take control
      </h2>

      {/* centered product */}
      <div className="absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 w-[min(92vw,860px)] z-[5]">{stage}</div>

      {/* bottom row */}
      <p className="absolute left-8 bottom-16 z-10 text-lg md:text-xl font-medium tracking-tight leading-tight max-w-[12rem]">
        Explore features. Activate layers.<br />See the full system.
      </p>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="absolute right-8 bottom-16 z-10 bg-white text-black px-7 py-4 text-sm font-medium hover:bg-white/85 transition-colors"
      >
        Launch Interactive View
      </button>

      {open && (
        <div role="dialog" aria-modal="true" aria-label={`${product.name} interactive view`} className="fixed inset-0 z-[300] bg-black flex items-center justify-center">
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close interactive view"
            className="absolute top-5 right-5 z-10 p-2 border border-white/40 hover:bg-white/10"
          >
            <X size={20} />
          </button>
          <div className="w-[min(96vw,1400px)]">{stage}</div>
        </div>
      )}
    </section>
  );
}
