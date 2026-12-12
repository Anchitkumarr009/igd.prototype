import Image from "next/image";
import { sindoor } from "@/data/site";
import { BgImage } from "./BgImage";
import { Reveal } from "./Reveal";
import { SectionTitle, sectionPadding } from "./SectionHeading";

export function OperationSindoor() {
  const s = sindoor;
  return (
    <section
      aria-labelledby={s.id}
      className="relative bg-black text-white py-8 md:py-10 lg:py-12 overflow-hidden min-h-[70svh] flex items-center"
    >
      <div className="absolute inset-0" aria-hidden="true">
        <BgImage src={s.backgroundImage} quality={70} />
        <div className="absolute inset-0 bg-linear-to-r from-black/80 via-black/40 to-black/80" />
      </div>

      <div className={`relative z-10 w-full ${sectionPadding}`}>
        <Reveal y={40} duration={1} className="mb-4 md:mb-6 text-center">
          <SectionTitle id={s.id} navTitle="Missions">{s.title}</SectionTitle>
          <p className="text-sm md:text-base text-white max-w-3xl leading-relaxed md:leading-6 font-medium mx-auto">{s.intro}</p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-5 items-stretch">
          <div className="lg:col-span-7 flex">
            <article className="group bg-white/[0.06] backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10 hover:bg-white/[0.09] hover:shadow-2xl hover:border-white/20 transition-all duration-500 flex flex-col w-full min-h-64">
              <div className="relative flex-[0_0_75%] overflow-hidden">
                <Image
                  src={s.flagship.image}
                  alt={s.flagship.alt}
                  width={1200}
                  height={500}
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/50 to-transparent opacity-70 transition-opacity duration-500" />
              </div>
              <div className="flex-[0_0_25%] p-3 md:p-4 flex items-center">
                <div className="flex items-start gap-2.5 w-full">
                  <div>
                    <h3 className="text-sm md:text-base font-black tracking-tight text-white mb-1 leading-tight md:leading-6">{s.flagship.title}</h3>
                    <p className="text-[10px] md:text-[11px] text-white/75 leading-snug line-clamp-2">{s.flagship.description}</p>
                  </div>
                </div>
              </div>
            </article>
          </div>

          <div className="lg:col-span-5 flex">
            <article className="group bg-white/[0.06] backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10 hover:bg-white/[0.09] hover:shadow-2xl hover:border-white/20 transition-all duration-500 w-full flex flex-col">
              <div className="p-4 flex-1 flex items-center justify-center bg-white/[0.03] transition-colors duration-300">
                <a
                  href={s.press.image}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${s.press.title} (opens full size in a new tab)`}
                  className="w-full flex items-center justify-center cursor-zoom-in"
                >
                  <Image
                    src={s.press.image}
                    alt={s.press.alt}
                    width={1144}
                    height={870}
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="w-full h-auto max-h-[220px] sm:max-h-[260px] lg:max-h-[320px] object-contain shadow-2xl transform transition-all duration-700 group-hover:scale-[1.03]"
                  />
                </a>
              </div>
              <div className="p-4 md:p-5 border-t border-white/10 bg-transparent transition-all duration-300">
                <h3 className="text-sm md:text-base font-bold tracking-wider text-white mb-1">{s.press.title}</h3>
                <div className="text-xs font-mono tracking-[0.25em] text-white/70 font-bold">{s.press.caption}</div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
