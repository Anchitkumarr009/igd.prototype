"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Download, Target } from "lucide-react";
import { hero } from "@/data/site";
import { BgImage } from "./BgImage";
import { Icon } from "./Icon";

export function Hero() {
  const [l1, l2, l3] = hero.lines;
  return (
    <section
      aria-labelledby="hero"
      className="relative min-h-[75vh] md:min-h-screen bg-black pt-12 md:pt-20 overflow-hidden"
    >
      <div className="absolute inset-0 overflow-hidden">
        <BgImage src="/images/home/hero-main-16x9.webp" priority position="center 30%" quality={80} />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="relative z-10 w-full px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 pt-6 pb-24 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center min-h-[calc(75vh-100px)] md:min-h-[calc(100vh-160px)]">
          <div className="lg:col-span-7 xl:col-span-8">
            <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, ease: "easeOut" }}>
              <div className="mb-6 md:mb-8">
                <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, delay: 0.3 }}>
                  <div className="flex items-start gap-4 md:gap-5 mb-6">
                    <div className="space-y-2" aria-hidden="true">
                      <motion.div className="w-1 h-20 bg-transparent" initial={{ height: 0 }} animate={{ height: 80 }} transition={{ duration: 0.8, delay: 0.2 }} />
                      <motion.div className="w-1 h-16 bg-white" initial={{ height: 0 }} animate={{ height: 64 }} transition={{ duration: 0.8, delay: 0.4 }} />
                      <motion.div className="w-1 h-12 bg-transparent" initial={{ height: 0 }} animate={{ height: 48 }} transition={{ duration: 0.8, delay: 0.6 }} />
                    </div>
                    <div>
                      <h2 id="hero" data-nav-title="Overview" className="sr-only">Home</h2>
                      <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-4xl font-black tracking-tight leading-tight sm:leading-9 md:leading-10">
                        <motion.span className="block mb-2 md:mb-4 text-white" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.3 }}>
                          {l1}
                        </motion.span>
                        <motion.span className="block mb-2 md:mb-4 relative inline-block" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.5 }}>
                          <span className="relative z-10 text-white">{l2}</span>
                          <motion.div className="absolute -bottom-2 left-0 h-[3px] bg-white" initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: 1.2, delay: 0.8 }} />
                        </motion.span>
                        <motion.span className="block text-xl sm:text-2xl md:text-3xl lg:text-3xl text-white mt-3 font-black" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.7 }}>
                          {l3}
                        </motion.span>
                      </h1>
                    </div>
                  </div>
                </motion.div>
              </div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.6 }} className="p-0 mb-8 relative max-w-4xl overflow-hidden transition-all duration-300">
                <div className="relative z-10">
                  <p className="text-sm md:text-base text-white/80 max-w-2xl leading-relaxed md:leading-6 mb-6">
                    {hero.intro.lead} <span className="text-white">{hero.intro.highlights[0]}</span>,{" "}
                    <span className="text-white">{hero.intro.highlights[1]}</span>,
                    <span className="text-white"> {hero.intro.highlights[2]}</span>,{" "}
                    <span className="text-white">{hero.intro.highlights[3]}</span>, and{" "}
                    <span className="text-white">{hero.intro.last}</span>
                  </p>
                  <ul className="flex flex-wrap items-center gap-3 sm:gap-6 text-[10px] font-mono tracking-[0.2em] uppercase text-white">
                    {hero.badges.map((b) => (
                      <li key={b.label} className="flex items-center gap-2">
                        <Icon name={b.icon} size={16} />
                        <span>{b.label}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.9 }} className="flex flex-col sm:flex-row gap-3 md:gap-4">
                <Link
                  href={hero.primaryCta.href}
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap min-h-14 w-full sm:w-auto bg-white text-black hover:bg-[#e5e5e5] text-[10px] sm:text-xs font-black tracking-widest sm:tracking-[0.2em] px-4 sm:px-8 py-3.5 md:py-5 rounded-xl group relative overflow-hidden transition-all duration-500 shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_40px_rgba(255,255,255,0.2)]"
                >
                  <motion.div
                    aria-hidden="true"
                    className="absolute inset-0 bg-linear-to-r from-transparent via-black/5 to-transparent"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "100%" }}
                    transition={{ duration: 0.6 }}
                  />
                  <span className="relative z-10 flex items-center gap-2">
                    <Target size={16} aria-hidden />
                    {hero.primaryCta.label}
                    <ArrowRight size={16} aria-hidden />
                  </span>
                </Link>
                {/* TODO: wire up the product-pack download form/modal (the live site opens a modal form). */}
                <button
                  type="button"
                  onClick={() => {
                    /* TODO: open document download modal */
                  }}
                  className="gap-2 whitespace-nowrap border min-h-14 w-full sm:w-auto bg-transparent text-white border-white/30 hover:bg-white/10 text-[10px] sm:text-xs font-black tracking-widest sm:tracking-[0.2em] px-4 sm:px-8 py-3.5 md:py-5 rounded-xl group transition-all duration-300 flex items-center justify-center"
                >
                  <Download size={16} className="mr-3" aria-hidden />
                  {hero.secondaryCta.label}
                </button>
              </motion.div>

            </motion.div>
          </div>

          <div className="lg:col-span-5 xl:col-span-4">
            <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1.2, delay: 0.5 }} className="space-y-4">
              <div className="bg-white/5 border border-white/10 p-4 md:p-5 relative overflow-hidden group rounded-2xl">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1 }} className="mb-4 md:mb-6">
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="text-2xl md:text-3xl font-black text-white tracking-tighter">{hero.statCard.value}</span>
                    <span className="text-[10px] font-black text-white/40 uppercase tracking-widest">{hero.statCard.unit}</span>
                  </div>
                  <div className="text-[10px] font-mono text-white/30 uppercase tracking-[0.2em]">{hero.statCard.caption}</div>
                </motion.div>
                <dl className="space-y-3">
                  {hero.statCard.rows.map((r) => (
                    <div key={r.label} className="flex justify-between items-center py-1 md:py-2">
                      <dt className="flex items-center gap-3 text-white/60">
                        <span className="w-4 h-4 flex items-center justify-center">
                          {r.icon === "dot" ? <span className="w-2 h-2 bg-green-500 rounded-full" /> : <Icon name={r.icon} size={16} />}
                        </span>
                        <span className="text-[10px] font-mono uppercase tracking-widest">{r.label}</span>
                      </dt>
                      <dd className="text-sm font-black text-white">{r.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {hero.miniStats.map((s) => (
                  <div key={s.label} className="bg-white/5 border border-white/10 text-white p-4 md:p-5 text-center relative group transition-all duration-500 rounded-2xl">
                    <div className="text-xl sm:text-2xl font-black mb-0.5 md:mb-1 text-white tracking-tighter">{s.value}</div>
                    <div className="text-[8px] sm:text-[10px] font-mono text-white/30 uppercase tracking-widest">{s.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
