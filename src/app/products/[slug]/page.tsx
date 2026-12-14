import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowDown, ArrowLeft } from "lucide-react";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { ScrollSections } from "@/components/kal/ScrollSections";
import { SmoothScroll } from "@/components/kal/SmoothScroll";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Icon } from "@/components/Icon";
import { ProductInteractive } from "@/components/ProductInteractive";
import { Reveal } from "@/components/Reveal";
import { productsSection, type Product, type ProductGroup } from "@/data/site";

const allProducts: Product[] = (productsSection.groups as ProductGroup[]).flatMap((g) => g.products);
const findProduct = (slug: string) => allProducts.find((p) => p.slug === slug);

export function generateStaticParams() {
  return allProducts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = findProduct(slug);
  return p ? { title: `${p.name} | IG Defence`, description: p.description } : {};
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = findProduct(slug);
  if (!product) notFound();

  if (product.slug === "ig-kal") {
    // 3D model and intro video are optional drop-in files; the page falls back to the cutout / image.
    const pub = (f: string) => existsSync(join(process.cwd(), "public", f));
    return (
      <div className="min-h-screen flex flex-col bg-black text-white">
        <Header />
        <main className="flex-1 pt-16">
          <SmoothScroll>
            <ScrollSections
              product={product}
              modelUrl={pub("models/kal.glb") ? "/models/kal.glb" : null}
              videoUrl={pub("videos/kal-intro.mp4") ? "/videos/kal-intro.mp4" : null}
            />
          </SmoothScroll>
        </main>
        <Footer />
      </div>
    );
  }

  const qualities = [
    { label: "Status", value: product.status },
    ...product.specs,
    { label: "Platform", value: product.tag },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-black text-white">
      <Header />
      <main className="flex-1 pt-16">
        {/* Hero: oversized title, caption row, scroll cue */}
        <section className="px-8 pt-24 md:pt-32">
          <Reveal y={20}>
            <h1 className="font-sans font-bold tracking-[-0.06em] leading-[0.85] text-[clamp(5rem,16vw,15rem)] break-words">
              {product.name}
            </h1>
          </Reveal>
          <div className="mt-16 md:mt-24 grid grid-cols-1 md:grid-cols-[232px_minmax(0,380px)_1fr] gap-x-8 gap-y-6 items-start">
            <div>
              <p className="text-[11px] leading-[1.15] font-semibold uppercase tracking-tight">{product.tag}</p>
              <p className="mt-6 font-mono text-[11px] uppercase">[{product.status}]</p>
            </div>
            <p className="text-[11px] leading-[1.15] font-semibold uppercase tracking-tight">{product.description}</p>
            <a href="#visual" aria-label="Scroll to next section" className="justify-self-end hidden md:block">
              <ArrowDown size={28} strokeWidth={1.5} />
            </a>
          </div>
        </section>

        <ProductInteractive product={product} />

        {/* Numbered qualities, "01 / 04" style */}
        <section className="px-8 mt-24 md:mt-40">
          <h2 className="font-sans text-xl md:text-2xl font-medium tracking-tight mb-10">{product.name} Build Qualities</h2>
          <ol className="border-t border-white/30">
            {qualities.map((q, i) => (
              <Reveal inView y={20} delay={i * 0.06} key={q.label} className="border-b border-white/30">
                <li className="grid grid-cols-[72px_1fr] md:grid-cols-[232px_1fr_auto] gap-x-8 gap-y-2 py-8 md:py-10 items-baseline">
                  <span className="font-mono text-[11px] uppercase">
                    {String(i + 1).padStart(2, "0")} / {String(qualities.length).padStart(2, "0")}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-tight text-white/60">{q.label}</span>
                  <span className="col-start-2 md:col-start-auto font-sans text-3xl md:text-6xl font-medium tracking-[-0.04em] leading-none">
                    {q.value}
                  </span>
                </li>
              </Reveal>
            ))}
          </ol>
        </section>

        {/* Footer row of the page: back link + icon */}
        <section className="px-8 py-24 md:py-32 flex items-center justify-between">
          <Link href="/#products" className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-tight hover:opacity-70 transition-opacity">
            <ArrowLeft size={18} strokeWidth={1.5} aria-hidden /> All products
          </Link>
          <div className="[&>svg]:w-8 [&>svg]:h-8 opacity-60" aria-hidden>
            <Icon name={product.icon} />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
