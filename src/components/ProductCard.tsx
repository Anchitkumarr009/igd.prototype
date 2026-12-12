import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Product } from "@/data/site";
import { BgImage } from "./BgImage";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";

const sizesByColumns = {
  1: "(min-width: 1280px) 1250px, 100vw",
  2: "(min-width: 1024px) 620px, 100vw",
  3: "(min-width: 1024px) 410px, (min-width: 768px) 50vw, 100vw",
} as const;

export function ProductCard({
  product,
  columns,
  accessLabel,
  index = 0,
}: {
  product: Product;
  columns: 1 | 2 | 3;
  accessLabel: string;
  index?: number;
}) {
  return (
    <Reveal inView y={24} duration={0.5} delay={index * 0.08} className="group relative">
    <article id={product.slug} className="h-full scroll-mt-28">
      <Link href={`/products/${product.slug}`} className="block h-full" aria-label={`${product.name} – ${accessLabel.toLowerCase()}`}>
        <div className="bg-white/[0.04] border border-white/10 hover:bg-white/[0.08] transition-all duration-700 p-4 cursor-pointer h-full relative overflow-hidden group">
          <BgImage src={product.image} className="opacity-[0.08]" sizes="50vw" quality={30} />
          <div className="absolute inset-0 bg-linear-to-r from-transparent via-black/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" aria-hidden="true" />

          <div className="relative -mx-4 -mt-4 mb-4 overflow-hidden group-hover:shadow-[0_0_30px_rgba(0,0,0,0.5)] transition-all duration-500">
            <Image
              src={product.image}
              alt={product.imageAlt}
              width={1536}
              height={850}
              sizes={sizesByColumns[columns]}
              className="block w-full aspect-video object-cover object-center transform transition-transform duration-1000 group-hover:scale-110"
            />
            <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent opacity-60 z-10" />
          </div>

          <div className="relative mb-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-1.5 bg-white/5 rounded-sm [&>svg]:w-6 [&>svg]:h-6">
                <Icon name={product.icon} />
              </div>
              <div className="px-2 py-0.5 text-[10px] font-bold bg-white/5 text-white/60">{product.status}</div>
            </div>
            <h3 className="text-base md:text-lg font-black tracking-tight text-white mb-1 leading-tight md:leading-7">{product.name}</h3>
            <p className="text-[10px] text-white/40 font-mono tracking-widest uppercase">{product.tag}</p>
          </div>

          <p className="relative text-xs md:text-sm text-white/70 mb-4 line-clamp-2 leading-relaxed md:leading-5">{product.description}</p>

          <dl className="relative grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
            {product.specs.map((s) => (
              <div key={s.label}>
                <dt className="text-[10px] font-mono text-white/60 uppercase tracking-widest mb-1">{s.label}</dt>
                <dd className="text-xs md:text-sm font-bold text-white leading-snug md:leading-5">{s.value}</dd>
              </div>
            ))}
          </dl>

          <div className="relative pt-4 flex items-center justify-between opacity-60 group-hover:opacity-100 transition-opacity">
            <span className="text-[10px] font-black tracking-[0.3em] text-white uppercase flex items-center">
              {accessLabel} <ArrowRight size={16} className="ml-2" aria-hidden />
            </span>
          </div>
        </div>
      </Link>
    </article>
    </Reveal>
  );
}
