import Image from "next/image";
import { productsSection } from "@/data/site";
import { BgImage } from "./BgImage";
import { ProductCard } from "./ProductCard";
import { Reveal } from "./Reveal";
import { SectionTitle, sectionPadding } from "./SectionHeading";

const gridCols = {
  1: "grid grid-cols-1 gap-3 md:gap-4 lg:gap-5",
  2: "grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 lg:gap-5",
  3: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4 lg:gap-5",
} as const;

export function KeyProducts() {
  const s = productsSection;
  return (
    <section
      aria-labelledby={s.id}
      className="relative bg-linear-to-b from-black via-[#0a101d] to-black text-white py-8 md:py-12 lg:py-14 overflow-hidden"
    >
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 opacity-[0.06] pointer-events-none overflow-hidden">
          {s.backdrop.map((b) => (
            <div key={b.image} className="absolute" style={{ width: b.width, left: b.left, right: b.right, top: b.top, bottom: b.bottom, transform: b.center ? "translateX(-50%)" : undefined }}>
              <Image src={b.image} alt="" width={1536} height={850} sizes="40vw" quality={30} className="w-full h-auto" />
            </div>
          ))}
        </div>
      </div>
      <div className="absolute inset-x-0 top-0 h-64 bg-linear-to-b from-black/80 via-black/40 to-transparent" aria-hidden="true" />

      <div className={`relative z-10 w-full ${sectionPadding}`}>
        <Reveal y={30} className="mb-6 md:mb-8">
          <SectionTitle id={s.id} navTitle="Portfolio" focusable className="scroll-mt-28 focus:outline-none">{s.title}</SectionTitle>
          <p className="text-sm md:text-base text-white max-w-3xl leading-relaxed md:leading-6">{s.intro}</p>
        </Reveal>

        <div className="space-y-8 md:space-y-10">
          {s.groups.map((g, gi) => (
            <Reveal
              key={g.title}
              inView
              y={30}
              duration={0.6}
              delay={gi * 0.08}
              className="relative overflow-hidden border border-white/10 bg-white/[0.025] p-4 sm:p-5 md:p-6 transition-all duration-500 hover:border-white/20 hover:bg-white/[0.04]"
            >
              <div className="absolute inset-x-0 top-0 h-[2px] bg-linear-to-r from-white/40 via-white/10 to-transparent" aria-hidden="true" />
              <div className="absolute inset-0 opacity-[0.035] pointer-events-none" aria-hidden="true">
                <BgImage src={g.products[0].image} sizes="50vw" quality={20} />
              </div>
              <div className="relative z-10 space-y-4">
                <div className="flex flex-col gap-2 border-l-2 border-white/20 pl-4">
                  <h3 className="text-base md:text-lg lg:text-xl font-black tracking-[0.14em] text-white uppercase">{g.title}</h3>
                  <p className="text-xs md:text-sm text-white/65 max-w-3xl leading-relaxed md:leading-5">{g.description}</p>
                </div>
                <div className={gridCols[g.columns]}>
                  {g.products.map((p, pi) => (
                    <ProductCard key={p.slug} product={p} columns={g.columns} accessLabel={s.accessLabel} index={pi} />
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
