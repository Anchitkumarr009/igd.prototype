"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Product } from "@/data/site";
import { HOTSPOTS, KEYFRAMES, ROTATION_Y, SHOT_NAMES } from "./config";

// Heavy 3D code is client-only and lazy.
const KalScene = dynamic(() => import("./KalScene"), { ssr: false });
const KalLoader = dynamic(() => import("./KalLoader"), { ssr: false });
const KalViewer = dynamic(() => import("./KalViewer"), { ssr: false });

type Quality = { label: string; value: string };

export function ScrollSections({
  product,
  modelUrl,
  videoUrl,
}: {
  product: Product;
  /** Public URL of kal.glb, or null when the file is missing (falls back to the cutout). */
  modelUrl: string | null;
  /** Public URL of an intro video, or null (falls back to the product image). */
  videoUrl: string | null;
}) {
  const cutout = product.cutout ?? product.image;
  const progress = useRef(0);
  const hotspotEls = useRef<(HTMLElement | null)[]>([]);
  const stageRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const pctRef = useRef<HTMLSpanElement>(null);
  const hdgRef = useRef<HTMLSpanElement>(null);
  const shotEls = useRef<(HTMLElement | null)[]>([]);

  const [webgl, setWebgl] = useState<boolean | null>(null);
  const [reduced, setReduced] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [sceneActive, setSceneActive] = useState(false);
  const [viewerOpen, setViewerOpen] = useState(false);
  const [tab, setTab] = useState(0);

  const use3d = webgl === true && !reduced;

  const qualities: Quality[] = [
    { label: "Status", value: product.status },
    ...product.specs,
    { label: "Platform", value: product.tag },
  ];

  // capability + preference detection
  useEffect(() => {
    const detect = () => {
      const c = document.createElement("canvas");
      setWebgl(!!(c.getContext("webgl2") || c.getContext("webgl")));
    };
    detect();
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mq = window.matchMedia("(max-width: 767px)");
    const upd = () => {
      setReduced(rm.matches);
      setMobile(mq.matches);
    };
    upd();
    rm.addEventListener("change", upd);
    mq.addEventListener("change", upd);
    return () => {
      rm.removeEventListener("change", upd);
      mq.removeEventListener("change", upd);
    };
  }, []);

  // ScrollTrigger: scene progress + intro reveal
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      if (use3d && stageRef.current) {
        ScrollTrigger.create({
          trigger: stageRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          onUpdate: (self) => {
            const p = self.progress;
            progress.current = p;
            // HUD readouts are written straight to the DOM (no React state per scroll tick)
            if (pctRef.current) pctRef.current.textContent = String(Math.round(p * 100)).padStart(3, "0");
            if (hdgRef.current) {
              const deg = ((ROTATION_Y[0] + (ROTATION_Y[1] - ROTATION_Y[0]) * p) * 180) / Math.PI;
              hdgRef.current.textContent = `${deg < 0 ? "-" : "+"}${String(Math.round(Math.abs(deg))).padStart(3, "0")}`;
            }
            let active = 0;
            KEYFRAMES.forEach((k, i) => {
              if (p >= k.p - 0.17) active = i;
            });
            shotEls.current.forEach((el, i) => el && (el.dataset.active = String(i === active)));
          },
          onToggle: (self) => setSceneActive(self.isActive),
        });
      }
      if (!reduced && mediaRef.current) {
        gsap.fromTo(
          mediaRef.current,
          { clipPath: "inset(18% 14% 18% 14%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "none",
            scrollTrigger: { trigger: mediaRef.current, start: "top 85%", end: "top 15%", scrub: true },
          },
        );
      }
    });
    return () => ctx.revert();
  }, [use3d, reduced]);

  // close viewer with Escape, lock scroll
  useEffect(() => {
    if (!viewerOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setViewerOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [viewerOpen]);

  return (
    <>
      <a href="#qualities" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[200] focus:bg-white focus:text-black focus:px-4 focus:py-2">
        Skip to build qualities
      </a>

      {/* top-edge loader line + corner status text (lazy) */}
      {use3d && <KalLoader hasModel={!!modelUrl} />}

      {/* fixed WebGL stage, visible only while the scroll wrapper is in range */}
      {use3d && (
        <div aria-hidden className={`fixed inset-0 z-0 bg-black transition-opacity duration-500 ${sceneActive ? "opacity-100" : "opacity-0"}`}>
          <KalScene progress={progress} active={sceneActive && !viewerOpen} modelUrl={modelUrl} hotspotEls={hotspotEls} mobile={mobile} />
        </div>
      )}

      {/* 1. Hero */}
      <section className="relative z-10 bg-black min-h-[calc(100vh-4rem)] px-8 pt-16 md:pt-20 flex flex-col">
        <h1 className="font-sans font-bold uppercase tracking-[-0.06em] leading-[0.82] text-[clamp(6rem,22vw,20rem)] break-words">
          {product.name}
        </h1>
        <div className="mt-auto pb-12 pt-16 grid grid-cols-1 md:grid-cols-[232px_minmax(0,420px)_1fr] gap-x-8 gap-y-6 items-start">
          <div>
            <p className="text-[11px] leading-[1.15] font-semibold uppercase tracking-tight">{product.tag}</p>
            <span className="mt-6 inline-block border border-white/60 px-2 py-0.5 font-mono text-[11px] uppercase">{product.status}</span>
          </div>
          <p className="text-[11px] leading-[1.15] font-semibold uppercase tracking-tight">{product.description}</p>
          <a href="#intro" aria-label="Scroll to next section" className="justify-self-end hidden md:block">
            <ArrowDown size={28} strokeWidth={1.5} />
          </a>
        </div>
      </section>

      {/* 2. Intro media: clip-path reveal */}
      <section id="intro" className="relative z-10 bg-black px-8 pb-24 scroll-mt-16">
        <div ref={mediaRef} className="relative w-full aspect-[16/9] overflow-hidden" style={{ clipPath: reduced ? undefined : "inset(18% 14% 18% 14%)" }}>
          {videoUrl ? (
            <video src={videoUrl} poster={product.image} autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover" />
          ) : (
            <Image src={product.image} alt={product.imageAlt} fill sizes="100vw" className="object-cover" />
          )}
        </div>
      </section>

      {/* 3 + 4. Scroll-driven stage (300vh): Tactical HUD over the fixed canvas */}
      <div ref={stageRef} className={`relative z-10 ${use3d ? "h-[300vh]" : "h-auto"}`}>
        <div className={`${use3d ? "sticky top-0 h-screen" : "relative min-h-[80vh] bg-black"} overflow-hidden [--kal-accent:#ffb020]`}>
          {!use3d && <Image src={cutout} alt={product.imageAlt} fill sizes="100vw" className="object-contain p-12" />}

          {/* HUD frame: faint grid, corner brackets, vignette */}
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:96px_96px]" />
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(0,0,0,0.65)_100%)]" />
          {["left-6 top-24 border-l border-t", "right-6 top-24 border-r border-t", "left-6 bottom-6 border-l border-b", "right-6 bottom-6 border-r border-b"].map((c) => (
            <span key={c} aria-hidden className={`pointer-events-none absolute size-6 border-[var(--kal-accent)] ${c}`} />
          ))}

          {/* top row: identity + status */}
          <div className="absolute left-10 top-28 font-mono text-[11px] uppercase leading-[1.5]">
            <p className="text-white">{product.name} {"//"} UAV-01</p>
            <p className="flex items-center gap-2 text-white/60">
              <span className="size-1.5 rounded-full bg-[var(--kal-accent)] animate-pulse" /> System online
            </p>
          </div>
          <div className="absolute right-10 top-28 font-mono text-[11px] uppercase leading-[1.5] text-right">
            <p className="text-white">3D interact</p>
            <p className="text-white/60">Scroll to scan</p>
          </div>

          {/* right rail: shot list */}
          {use3d && (
            <ol aria-hidden className="absolute right-10 top-1/2 -translate-y-1/2 hidden md:flex flex-col gap-4 font-mono text-[11px] uppercase">
              {SHOT_NAMES.map((n, i) => (
                <li
                  key={n}
                  ref={(el) => {
                    shotEls.current[i] = el;
                  }}
                  data-active={i === 0}
                  className="flex items-center justify-end gap-3 text-white/35 transition-colors data-[active=true]:text-white"
                >
                  <span>{n}</span>
                  <span className="h-px w-6 bg-current transition-all data-[active=true]:w-10" />
                  <span>{String(i + 1).padStart(2, "0")}</span>
                </li>
              ))}
            </ol>
          )}

          {/* telemetry readout */}
          {use3d && (
            <p aria-hidden className="absolute left-1/2 -translate-x-1/2 bottom-24 hidden md:block font-mono text-[11px] uppercase tracking-widest text-white/60">
              HDG <span ref={hdgRef}>-034</span>° &nbsp;·&nbsp; SCAN <span ref={pctRef}>000</span>%
            </p>
          )}

          {/* hotspots: ring + leader line + label, positioned by the 3D rig every frame */}
          {use3d &&
            !mobile &&
            HOTSPOTS.map((h, i) => (
              <div
                key={h.ref}
                ref={(el) => {
                  hotspotEls.current[i] = el;
                }}
                aria-hidden
                className="pointer-events-none absolute left-0 top-0 size-9 rounded-full border border-[var(--kal-accent)] flex items-center justify-center opacity-0 will-change-transform"
              >
                <span className="size-1.5 rounded-full bg-[var(--kal-accent)]" />
                <span className="absolute left-full top-1/2 h-px w-16 bg-[var(--kal-accent)]" />
                <span className="absolute left-[calc(100%+4rem)] top-1/2 -translate-y-1/2 whitespace-nowrap border-l border-[var(--kal-accent)] pl-2 font-mono text-[10px] uppercase leading-tight">
                  <span className="block text-[var(--kal-accent)]">{h.ref}</span>
                  <span className="block text-white">{h.label}</span>
                </span>
              </div>
            ))}

          {/* CTA row */}
          <div className="absolute inset-x-10 bottom-12 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <p className="text-lg md:text-xl font-medium tracking-tight leading-tight max-w-[14rem]">
              Explore features. Activate layers.<br />See the full system.
            </p>
            <button
              type="button"
              onClick={() => setViewerOpen(true)}
              className="group inline-flex items-center gap-3 bg-white text-black px-7 py-4 text-sm font-medium hover:bg-[var(--kal-accent)] transition-colors self-start sm:self-auto"
            >
              Launch Interactive View
              <span aria-hidden className="font-mono transition-transform group-hover:translate-x-1">→</span>
            </button>
          </div>
        </div>
      </div>

      {/* 5. Build qualities: white panel with tabs */}
      <section id="qualities" className="relative z-10 bg-white text-black px-8 py-20 md:py-28 scroll-mt-16">
        <div className="flex items-start justify-between">
          <h2 className="font-sans text-xl md:text-2xl font-medium tracking-tight">{product.name} Build Qualities</h2>
          <span className="font-mono text-[11px] uppercase" aria-live="polite">
            {String(tab + 1).padStart(2, "0")} / {String(qualities.length).padStart(2, "0")}
          </span>
        </div>
        <div role="tablist" aria-label="Build qualities" className="mt-10 flex flex-wrap gap-x-8 gap-y-2 border-b border-black/20">
          {qualities.map((q, i) => (
            <button
              key={q.label}
              role="tab"
              id={`tab-${i}`}
              aria-selected={tab === i}
              aria-controls="quality-panel"
              onClick={() => setTab(i)}
              className="relative pb-3 text-[11px] font-semibold uppercase tracking-tight"
            >
              {q.label}
              <motion.span
                aria-hidden
                className="absolute inset-x-0 -bottom-px h-[2px] bg-black origin-left"
                initial={false}
                animate={{ scaleX: tab === i ? 1 : 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              />
            </button>
          ))}
        </div>
        <div id="quality-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} className="mt-12 md:mt-16 grid md:grid-cols-[232px_1fr] gap-8 min-h-[16rem] overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.span
              key={`n-${tab}`}
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -40, opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="font-sans font-bold tracking-[-0.06em] leading-none text-[clamp(6rem,16vw,14rem)]"
            >
              {String(tab + 1).padStart(2, "0")}
            </motion.span>
          </AnimatePresence>
          <AnimatePresence mode="wait">
            <motion.p
              key={`t-${tab}`}
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -40, opacity: 0 }}
              transition={{ duration: 0.35, delay: 0.05 }}
              className="font-sans text-3xl md:text-6xl font-medium tracking-[-0.04em] leading-[1.05] self-end"
            >
              {qualities[tab].value}
            </motion.p>
          </AnimatePresence>
        </div>
      </section>

      {/* 6. Closing word */}
      <section aria-hidden className="relative z-10 bg-black px-8 py-24 md:py-40 overflow-hidden">
        <p className="font-sans font-bold uppercase tracking-[-0.06em] leading-[0.82] text-[clamp(6rem,28vw,26rem)] text-center">
          {product.name}
        </p>
      </section>

      {/* full-screen interactive viewer */}
      {viewerOpen && (
        <div role="dialog" aria-modal="true" aria-label={`${product.name} interactive view`} data-lenis-prevent className="fixed inset-0 z-[300] bg-white text-black">
          <button type="button" onClick={() => setViewerOpen(false)} aria-label="Close interactive view" className="absolute top-5 right-5 z-10 p-2 border border-black/40 hover:bg-black/10">
            <X size={20} />
          </button>
          {webgl ? <KalViewer modelUrl={modelUrl} /> : <Image src={cutout} alt={product.imageAlt} fill sizes="100vw" className="object-contain p-12" />}

          {/* compact spec sheet */}
          <aside aria-label={`${product.name} specifications`} className="absolute left-5 bottom-5 z-10 w-[min(20rem,calc(100vw-2.5rem))] max-h-[55vh] overflow-y-auto border border-black/20 bg-white/90 backdrop-blur p-4">
            <p className="font-mono text-[10px] uppercase tracking-widest text-black/50">{product.name} {"//"} Specifications</p>
            <dl className="mt-3 space-y-2">
              {(product.details ?? product.specs).map((d) => (
                <div key={d.label} className="grid grid-cols-[7.5rem_1fr] gap-3 border-t border-black/10 pt-2 first:border-t-0 first:pt-0">
                  <dt className="font-mono text-[10px] uppercase leading-tight text-black/55">{d.label}</dt>
                  <dd className="text-xs font-semibold leading-tight">{d.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
          <p aria-hidden className="pointer-events-none absolute right-5 bottom-5 font-mono text-[10px] uppercase tracking-widest text-black/40">Drag to rotate · Scroll to zoom</p>
        </div>
      )}
    </>
  );
}
