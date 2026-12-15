import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Product } from "@/data/site";
import { ProductViewerShell } from "./ProductViewerShell";

export function KalProductPage({ product, modelUrl }: { product: Product; modelUrl: string | null }) {
  const facts = [
    { label: "Status", value: product.status },
    { label: "Platform type", value: product.specs[0].value },
    { label: product.specs[1].label, value: product.specs[1].value },
    { label: "Platform", value: product.tag },
  ];

  return (
    <>
      {/* 1. Hero */}
      <section className="px-5 pt-14 sm:px-8 md:pt-20">
        <div>
          <span className="inline-flex items-center gap-2 border border-white/25 px-3 py-1 font-mono text-[11px] uppercase tracking-widest">
            <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden /> {product.status}
          </span>
          <h1 className="mt-6 font-sans font-bold uppercase leading-[0.85] tracking-[-0.06em] text-[clamp(5.5rem,20vw,18rem)]">
            {product.name}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/70 md:text-2xl">{product.tag}</p>
        </div>
        <div className="mt-10 md:mt-14">
          <ProductViewerShell
            name={product.name}
            cutout={product.cutout ?? product.image}
            alt={product.imageAlt}
            modelUrl={modelUrl}
          />
        </div>
      </section>

      {/* 2. Key facts */}
      <section aria-labelledby="facts" className="px-5 py-16 sm:px-8 md:py-24">
        <h2 id="facts" className="font-mono text-[11px] uppercase tracking-widest text-white/50">Key facts</h2>
        <dl className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 md:gap-4">
          {facts.map((f) => (
            <div key={f.label} className="h-full border border-white/10 bg-white/[0.04] p-5 md:p-6 transition-colors hover:bg-white/[0.07]">
                <dt className="font-mono text-[11px] uppercase tracking-widest text-white/50">{f.label}</dt>
                <dd className="mt-4 text-xl font-semibold leading-tight tracking-tight md:text-2xl">{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* 3. Overview */}
      <section aria-labelledby="overview" className="border-t border-white/10 px-5 py-16 sm:px-8 md:py-28">
        <div className="grid gap-8 md:grid-cols-[232px_1fr] md:gap-12">
          <h2 id="overview" className="font-mono text-[11px] uppercase tracking-widest text-white/50">Overview</h2>
          <p className="max-w-4xl text-2xl font-medium leading-snug tracking-tight md:text-4xl md:leading-[1.2]">{product.description}</p>
        </div>
      </section>

      {/* 4. End */}
      <section className="border-t border-white/10 px-5 py-16 sm:px-8 md:py-28">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <h2 className="max-w-xl text-3xl font-bold leading-tight tracking-tight md:text-5xl">Talk to our team about {product.name}.</h2>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contact-us"
              className="group inline-flex min-h-12 items-center justify-center gap-3 bg-white px-7 text-sm font-semibold text-black transition-colors hover:bg-white/85"
            >
              Request a demo <ArrowRight size={16} aria-hidden className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/#products"
              className="inline-flex min-h-12 items-center justify-center gap-3 border border-white/30 px-7 text-sm font-semibold transition-colors hover:bg-white/10"
            >
              <ArrowLeft size={16} aria-hidden /> All products
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
