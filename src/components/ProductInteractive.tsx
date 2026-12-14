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
    <div className="relative w-full aspect-[16/9]">
      <Image
        src={product.image}
        alt={product.imageAlt}
        fill
        sizes="100vw"
        priority
        className="object-cover"
      />
      {spots.map((s, i) => (
        <button
          key={i}
          type="button"
          onClick={() => setActive(active === i ? null : i)}
          aria-label={`${items[i].label}: ${items[i].value}`}
          aria-pressed={active === i}
          className="absolute -translate-x-1/2 -translate-y-1/2 size-10 rounded-full border border-white/80 flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          style={{ left: s.left, top: s.top }}
        >
          <span className="size-2.5 rounded-full bg-white animate-pulse" />
          {active === i && (
            <span className="absolute left-1/2 top-full mt-3 -translate-x-1/2 whitespace-nowrap bg-white text-black px-3 py-2 text-left">
              <span className="block font-mono text-[10px] uppercase text-black/60">{items[i].label}</span>
              <span className="block text-sm font-semibold">{items[i].value}</span>
            </span>
          )}
        </button>
      ))}
    </div>
  );

  return (
    <section id="visual" className="relative bg-black scroll-mt-20 mt-16 md:mt-20">
      <div className="px-8 flex items-start justify-between font-mono text-[11px] uppercase leading-tight">
        <span>System<br />online</span>
        <span className="text-right">Interact<br />with markers</span>
      </div>
      <h2 className="px-8 mt-2 text-center font-sans font-bold uppercase tracking-[-0.05em] leading-[0.85] text-[clamp(3rem,11vw,10rem)]">
        Take control
      </h2>
      <div className="mt-4">{stage}</div>
      <div className="px-8 pb-12 -mt-16 relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <p className="text-xl md:text-2xl font-medium tracking-tight leading-tight max-w-xs">
          Explore the platform.<br />Tap a marker.
        </p>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="bg-white text-black px-6 py-4 text-sm font-medium hover:bg-white/85 transition-colors self-start sm:self-auto"
        >
          Launch Interactive View
        </button>
      </div>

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
          <div className="w-full max-w-[1600px]">{stage}</div>
        </div>
      )}
    </section>
  );
}
