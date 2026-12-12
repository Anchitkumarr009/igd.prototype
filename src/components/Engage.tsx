"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Download, Users } from "lucide-react";
import { engage } from "@/data/site";
import { BgImage } from "./BgImage";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";
import { SectionTitle, sectionPadding } from "./SectionHeading";

export function Engage() {
  const e = engage;
  return (
    <section aria-labelledby={e.id} className="relative bg-black text-white py-8 md:py-10 lg:py-12 overflow-hidden">
      <div className="absolute inset-0" aria-hidden="true">
        <BgImage src={e.backgroundImage} quality={70} />
        <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/50 to-black/80" />
      </div>

      <div className={`relative z-10 w-full ${sectionPadding}`}>
        <Reveal y={50} duration={1.2} className="text-center">
          <SectionTitle id={e.id} navTitle="Connect">{e.title}</SectionTitle>
          <p className="text-sm md:text-base text-white/80 mb-6 leading-relaxed md:leading-6 font-medium max-w-2xl mx-auto">{e.intro}</p>

          <ul className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4 lg:gap-5 mb-6 md:mb-7">
            {e.tiles.map((t, i) => (
              <motion.li
                key={t.title}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 + i * 0.2 }}
                className="p-4 bg-white/[0.05] border border-white/10 hover:bg-white/[0.09] transition-all duration-300 group relative overflow-hidden"
              >
                <div className="absolute inset-0 opacity-[0.08] blur-sm pointer-events-none" aria-hidden="true">
                  <BgImage src={t.image} sizes="33vw" quality={20} />
                </div>
                <div className="absolute inset-0 bg-linear-to-r from-transparent via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" aria-hidden="true" />
                <div className="relative z-10">
                  <Icon name={t.icon} size={24} className="mx-auto mb-3" />
                  <h3 className="text-sm md:text-base font-black mb-2 tracking-wide text-white">{t.title}</h3>
                  <p className="text-xs text-white/70 leading-relaxed">{t.description}</p>
                </div>
              </motion.li>
            ))}
          </ul>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
            className="flex flex-col sm:flex-row gap-3 justify-center items-center"
          >
            <Link
              href={e.primaryCta.href}
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap shadow-md hover:shadow-xl min-h-14 sm:w-auto bg-white text-black text-[10px] sm:text-xs font-black tracking-widest sm:tracking-[0.2em] px-4 sm:px-7 py-3.5 md:py-4 rounded-xl group relative overflow-hidden transition-all duration-300"
            >
              <span className="relative z-10 flex items-center justify-center gap-3 w-full text-center">
                <Users size={16} aria-hidden />
                {e.primaryCta.label}
                <ArrowRight size={16} aria-hidden />
              </span>
            </Link>
            {/* TODO: wire up the product-pack download form/modal. */}
            <button
              type="button"
              onClick={() => {
                /* TODO: open document download modal */
              }}
              className="gap-2 whitespace-nowrap border min-h-14 sm:w-auto bg-transparent text-white border-white/30 hover:bg-white/10 text-[10px] sm:text-xs font-black tracking-widest sm:tracking-[0.2em] px-4 sm:px-7 py-3.5 md:py-4 rounded-xl group transition-all duration-300 flex items-center justify-center"
            >
              <span className="relative z-10 flex items-center justify-center gap-3 w-full text-center">
                <Download size={16} aria-hidden />
                {e.secondaryCta.label}
              </span>
            </button>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
