import Image from "next/image";
import { CircleCheckBig } from "lucide-react";
import { useCases } from "@/data/site";
import { BgImage } from "./BgImage";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";
import { SectionTitle, sectionPadding } from "./SectionHeading";

export function UseCases() {
  const u = useCases;
  return (
    <section
      aria-labelledby={u.id}
      className="relative bg-linear-to-b from-black via-[#0a101d] to-[#020617] py-8 md:py-12 lg:py-14 overflow-hidden"
    >
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          {u.collage.map((c, i) => (
            <div
              key={i}
              className="absolute rounded-sm overflow-hidden"
              style={{ width: c.width, height: c.height, left: c.left, right: c.right, top: c.top, bottom: c.bottom }}
            >
              <BgImage src={c.image} sizes="35vw" quality={30} />
            </div>
          ))}
        </div>
      </div>

      <div className={`relative z-10 w-full ${sectionPadding}`}>
        <Reveal y={40} duration={1} className="mb-6 md:mb-8">
          <SectionTitle id={u.id} navTitle="Use Cases">{u.title}</SectionTitle>
          <p className="text-sm md:text-base text-white max-w-3xl leading-relaxed md:leading-6 font-medium">{u.intro}</p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-5 md:gap-x-6 gap-y-6 md:gap-y-8 mt-6 md:mt-8">
          {u.items.map((item, i) => (
            <Reveal key={item.title} inView y={30} delay={i * 0.2} hoverY={-10}>
              <article className="flex flex-col group h-full relative bg-white/[0.06] backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden transition-all duration-500 hover:bg-white/[0.09] hover:shadow-2xl hover:border-white/20">
                <div className="relative overflow-hidden aspect-[16/9]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transform transition-transform duration-[2s] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent opacity-70 transition-opacity duration-500" />
                  <div className="absolute top-3 left-3">
                    <div className="flex items-center gap-2 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/20">
                      <div className={`w-1.5 h-1.5 rounded-full ${item.statusColor} animate-pulse`} />
                      <span className="text-[10px] font-black tracking-widest text-white">{item.status}</span>
                    </div>
                  </div>
                  <div className="absolute bottom-3 left-3 text-white">
                    <div className="text-[9px] font-black tracking-[0.2em] opacity-90 mb-0.5">{item.statLeft.label}</div>
                    <div className="text-xs font-black tracking-wider">{item.statLeft.value}</div>
                  </div>
                  <div className="absolute bottom-3 right-3 text-white text-right">
                    <div className="text-[9px] font-black tracking-[0.2em] opacity-90 mb-0.5">{item.statRight.label}</div>
                    <div className="text-xs font-black tracking-wider">{item.statRight.value}</div>
                  </div>
                </div>

                <div className="p-4 flex flex-col flex-1 relative z-10">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="p-2 bg-white/[0.08] rounded-xl transition-all duration-300 flex-shrink-0">
                      <div className="text-white">
                        <Icon name={item.icon} size={32} />
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-base md:text-lg font-black text-white tracking-tight mb-1.5 leading-tight md:leading-7">{item.title}</h3>
                      <p className="text-sm text-white/75 leading-relaxed line-clamp-2">{item.description}</p>
                    </div>
                  </div>
                  <div className="space-y-2 flex-1">
                    <div>
                      <span className="text-[10px] font-black tracking-widest text-white/55 mb-0.5 block">{u.scenarioLabel}</span>
                      <p className="text-xs text-white/90 font-medium leading-relaxed italic border-l-2 border-white/20 pl-3 line-clamp-2">
                        &quot;{item.scenario}&quot;
                      </p>
                    </div>
                    <div>
                      <span className="text-[10px] font-black tracking-widest text-white/55 mb-0.5 block">{u.capabilitiesLabel}</span>
                      <ul className="flex flex-wrap gap-1">
                        {item.capabilities.map((c) => (
                          <li key={c} className="flex items-center gap-1.5 text-xs text-white/75 bg-white/[0.06] px-2 py-1 rounded-md">
                            <CircleCheckBig size={8} className="text-white/60 flex-shrink-0" aria-hidden />
                            <span className="line-clamp-1">{c}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" aria-hidden="true" />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
