import { metrics } from "@/data/site";
import { BgImage } from "./BgImage";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";
import { SectionTitle, sectionPadding } from "./SectionHeading";

export function ProvenPerformance() {
  const m = metrics;
  return (
    <section aria-labelledby={m.id} className="relative bg-black py-8 md:py-10 lg:py-12 overflow-hidden">
      <div className="absolute inset-0" aria-hidden="true">
        <BgImage src={m.backgroundImage} quality={70} />
        <div className="absolute inset-0 bg-linear-to-b from-black/60 via-black/30 to-black/60" />
      </div>

      <div className={`relative z-10 w-full ${sectionPadding}`}>
        <Reveal y={40} duration={1} className="mb-6">
          <SectionTitle id={m.id} navTitle="Performance">{m.title}</SectionTitle>
          <p className="text-sm md:text-base text-white/80 max-w-3xl leading-relaxed md:leading-6 font-medium">{m.intro}</p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4 lg:gap-5 mb-5 md:mb-6">
          {m.primary.map((c, i) => (
            <Reveal key={c.label} y={50} delay={i * 0.15} className="group">
              <div className="p-4 bg-white/[0.05] border border-white/10 hover:bg-white/[0.09] transition-all duration-500 relative h-full overflow-hidden group">
                <div className="absolute inset-0 opacity-10 blur-sm pointer-events-none" aria-hidden="true">
                  <BgImage src={m.cardBackground} sizes="33vw" quality={20} />
                </div>
                <div className="relative z-10">
                  <div className="mb-3 flex items-center justify-between">
                    <div className="p-1.5 rounded-xl [&>svg]:w-5 [&>svg]:h-5">
                      <Icon name={c.icon} />
                    </div>
                    <div className="text-[10px] font-mono tracking-widest text-white/40 uppercase">{c.label}</div>
                  </div>
                  <div className="mb-4">
                    <div className="text-xl sm:text-2xl font-black text-white tracking-tighter mb-1">{c.value}</div>
                    <div className="h-1 w-12 bg-white/20 rounded-full" aria-hidden="true" />
                  </div>
                  <p className="text-xs text-white/70 leading-relaxed font-medium">{c.note}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {m.secondary.map((s) => (
            <div key={s.label} className="p-3 sm:p-4 text-center relative bg-white/[0.03] border border-white/5 hover:bg-white/[0.06] transition-all duration-500">
              <div className="text-xl md:text-2xl font-black mb-1 text-white tracking-tighter">{s.value}</div>
              <div className="text-[10px] font-mono tracking-widest text-white/40 uppercase">{s.label}</div>
            </div>
          ))}
        </div>

        <Reveal inView y={30} className="mt-6 md:mt-8 pt-5 md:pt-6 border-t border-white/5">
          <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {m.badges.map((b) => (
              <li key={b.label} className="flex flex-col items-center gap-2 group cursor-default">
                <div className="p-2.5 bg-white/5 border border-white/10 group-hover:bg-white/10 group-hover:border-white/20 transition-all duration-300 [&>svg]:w-5 [&>svg]:h-5">
                  <Icon name={b.icon} />
                </div>
                <div className="text-[10px] font-black tracking-widest text-white/50 group-hover:text-white transition-colors text-center uppercase">{b.label}</div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
