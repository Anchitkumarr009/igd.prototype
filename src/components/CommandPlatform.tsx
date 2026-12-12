import Image from "next/image";
import { platform } from "@/data/site";
import { BgImage } from "./BgImage";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";
import { SectionTitle, sectionPadding } from "./SectionHeading";

export function CommandPlatform() {
  const p = platform;
  return (
    <section
      aria-labelledby={p.id}
      className="relative bg-linear-to-b from-[#0a101d] via-[#020617] to-black py-8 md:py-10 lg:py-12 overflow-hidden"
    >
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 opacity-[0.15] pointer-events-none">
          <BgImage src={p.backgroundImage} quality={60} />
        </div>
      </div>

      <div className={`relative z-10 w-full ${sectionPadding}`}>
        <Reveal y={30} className="mb-6">
          <SectionTitle id={p.id} navTitle="Platform">{p.title}</SectionTitle>
          <p className="text-sm md:text-base text-white/85 max-w-3xl mb-2 font-medium">{p.tagline}</p>
          <p className="text-xs md:text-sm text-white/70 max-w-2xl">{p.integration}</p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4 lg:gap-5 mb-5 md:mb-6">
          {p.features.map((f) => (
            <article
              key={f.title}
              className="bg-white/[0.04] border border-white/10 text-white transition-all duration-500 group relative hover:scale-[1.02] hover:bg-white/[0.08] overflow-hidden"
            >
              <div className="relative overflow-hidden bg-linear-to-br from-[#0a101d]/30 to-black/50">
                <div className="relative w-full aspect-[16/7] group-hover:scale-105 group-hover:brightness-110 transition-all duration-500">
                  <Image src={f.image} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover object-center" />
                </div>
                <div className="absolute inset-0 bg-linear-to-t from-[#020617] via-transparent to-transparent" />
              </div>
              <div className="absolute inset-0 opacity-[0.08] blur-sm pointer-events-none" aria-hidden="true">
                <BgImage src={f.image} sizes="10vw" quality={20} />
              </div>
              <div className="absolute inset-0 bg-linear-to-r from-transparent via-black/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" aria-hidden="true" />
              <div className="p-4 relative z-10">
                <div className="flex items-center mb-3">
                  <div className="mr-3 group-hover:scale-110 transition-transform [&>svg]:w-6 [&>svg]:h-6">
                    <Icon name={f.icon} />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-white/60 mb-1">{f.tag}</div>
                    <h3 className="text-sm md:text-base font-bold tracking-tight text-white">{f.title}</h3>
                  </div>
                </div>
                <p className="text-xs leading-relaxed text-white/70 line-clamp-3">{f.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="p-4 bg-white/[0.04] border border-white/10 text-white relative overflow-hidden transition-all duration-300">
          <div className="absolute inset-0 opacity-[0.08] blur-sm pointer-events-none" aria-hidden="true">
            <BgImage src={p.backgroundImage} sizes="50vw" quality={20} />
          </div>
          <h3 className="text-base md:text-lg font-black text-center mb-4 tracking-wider text-white relative z-10">{p.flowTitle}</h3>
          <ol className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 relative">
            {p.flow.map((step) => (
              <li key={step.title} className="text-center relative bg-black/25 border border-white/10 p-3">
                <div className="w-9 h-9 flex items-center justify-center mx-auto mb-3 bg-[#020617] relative z-10">
                  <Icon name={step.icon} size={16} />
                </div>
                <div className="text-xs font-bold mb-1 tracking-wider text-white">{step.title}</div>
                <div className="text-[11px] text-white/65">{step.subtitle}</div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
