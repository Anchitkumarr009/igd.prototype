import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { gridChain } from "@/data/site";
import { GridChainBehavior } from "./GridChainBehavior";
import { sectionPadding } from "./SectionHeading";

/**
 * GRID Chain: Sense -> Strike -> Defend -> Sustain.
 * Server-rendered; all text and links are in the HTML. Pinning, crossfades and the progress line are
 * CSS (see `.gc-*` in globals.css) and only apply at >=900px with motion allowed. <GridChainBehavior>
 * only toggles state attributes on scroll.
 */
export function GridChain() {
  const g = gridChain;
  return (
    <section
      id={g.id}
      aria-labelledby="grid-chain-title"
      data-nav-title="GRID Chain"
      className="gc relative bg-[#0f1729] border-t border-white/10 scroll-mt-20"
    >
      <GridChainBehavior />

      <a
        href={g.skip.href}
        data-gc-skip
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60] focus:bg-white focus:text-black focus:px-4 focus:py-2 focus:rounded text-xs font-bold"
      >
        {g.skip.label}
      </a>

      <div className={`${sectionPadding} pt-12 md:pt-16 pb-8`}>
        <h2 id="grid-chain-title" className="text-lg md:text-xl lg:text-2xl font-black tracking-tight mb-4 text-white">
          {g.title}
        </h2>
        <p className="text-sm md:text-base text-white/80 max-w-2xl leading-relaxed md:leading-6">{g.intro}</p>
      </div>

      <nav aria-label={g.indexLabel} className="gc-index border-y border-white/10 bg-[#0f1729]/90">
        <ol className={`${sectionPadding} grid grid-cols-4`}>
          {g.stages.map((s, i) => (
            <li key={s.id} className="relative">
              <a
                href={`#${s.id}`}
                data-gc-link={s.id}
                aria-current={i === 0 ? "step" : undefined}
                className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-2 py-3 sm:py-4 text-white/50 hover:text-white aria-[current=step]:text-white transition-colors"
              >
                <span className="font-mono text-[10px] tracking-[0.2em]">{s.n}</span>
                <span className="text-[10px] sm:text-xs font-black tracking-[0.2em] uppercase">{s.title}</span>
              </a>
              <i aria-hidden="true" className="gc-index-bar" />
            </li>
          ))}
        </ol>
      </nav>

      <div className={`gc-chain ${sectionPadding} py-8 md:py-12`}>
        <div className="gc-visual" aria-hidden="true">
          {g.stages.map((s, i) => (
            <div key={s.id} className="gc-layer" data-on={i === 0 ? "true" : "false"} data-layer={s.id}>
              <Image
                src={s.image}
                alt=""
                width={1536}
                height={850}
                sizes="(min-width: 900px) 55vw, 100vw"
                className="gc-img block w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-transparent" />
              <span className="absolute left-4 bottom-4 px-2 py-1 bg-black/60 border border-white/20 text-[10px] font-mono tracking-[0.2em] uppercase text-white">
                {s.tab}
              </span>
            </div>
          ))}
        </div>

        <div className="gc-chapters">
          {g.stages.map((s, i) => (
            <article
              key={s.id}
              id={s.id}
              aria-labelledby={`${s.id}-title`}
              data-active={i === 0 ? "true" : "false"}
              className="gc-chapter scroll-mt-40"
            >
              <figure className="gc-fig relative overflow-hidden border border-white/10 mb-6">
                <Image
                  src={s.image}
                  alt={s.imageAlt}
                  width={1536}
                  height={850}
                  sizes="(min-width: 768px) 80vw, 100vw"
                  className="block w-full aspect-video object-cover"
                />
                <span className="absolute left-3 bottom-3 px-2 py-1 bg-black/60 border border-white/20 text-[10px] font-mono tracking-[0.2em] uppercase text-white">
                  {s.tab}
                </span>
              </figure>

              <div className="gc-card bg-white/[0.04] border border-white/10 p-5 md:p-8 relative">
                <p className="text-[10px] font-mono text-white/40 uppercase tracking-[0.2em] mb-3">
                  {s.n} / {s.title} — {s.verb}
                </p>
                <h3 id={`${s.id}-title`} className="gc-title text-2xl md:text-4xl font-black tracking-tight text-white mb-2 uppercase">
                  {s.title}
                </h3>
                <p className="text-base md:text-lg font-bold text-white mb-3">{s.caption}</p>
                <p className="text-sm md:text-base text-white/70 leading-relaxed md:leading-6 mb-5 max-w-xl">{s.body}</p>
                <ul className="space-y-2 mb-6 max-w-xl">
                  {s.points.map((p) => (
                    <li key={p} className="flex gap-3 text-xs md:text-sm text-white/70 leading-relaxed md:leading-5">
                      <span aria-hidden="true" className="mt-2 h-px w-4 shrink-0 bg-white/50" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={`#${s.product}`}
                  className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-black tracking-[0.2em] uppercase text-white hover:text-white/80"
                >
                  {s.linkLabel}
                  <ArrowRight size={16} aria-hidden />
                </a>
                <i aria-hidden="true" className="gc-bar" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
