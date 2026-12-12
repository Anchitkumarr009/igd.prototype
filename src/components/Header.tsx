"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Menu, Minus, Plus, X } from "lucide-react";
import { nav } from "@/data/site";

type Panel = "products" | "insights" | null;

const underline =
  "absolute bottom-0 left-0 h-[1px] w-full bg-white transition-transform duration-[600ms] ease-in-out origin-right scale-x-0 group-hover:scale-x-100 group-hover:origin-left";
const navItem = "relative px-3 py-2 text-sm font-normal rounded-none transition-colors group text-white hover:text-white";

export function Header() {
  const [panel, setPanel] = useState<Panel>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPanel(null);
        setMobileOpen(false);
      }
    };
    const onDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setPanel(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, []);

  const [first, second, ...rest] = nav.links;
  const beforeProducts = [first, second];
  const afterProducts = rest;

  return (
    <div ref={headerRef} className="fixed top-0 w-full z-50" onMouseLeave={() => setPanel(null)}>
      <header style={{ fontFamily: "Helvetica, Arial, sans-serif" }} className="backdrop-blur-2xl transition-all duration-500 border-b border-white/5 bg-[#030712]/40 shadow-xl">
        <nav aria-label="Main" className="w-full px-4 lg:px-6">
          <div className="flex h-20 items-center">
            <div className="flex items-center px-4 py-2 rounded-lg transition-all duration-200">
              <Link href="/" className="group flex items-center space-x-3" aria-label="IG Defence home">
                <Image
                  src="/images/brand/IGDefence.png"
                  alt="IG Defence"
                  width={1080}
                  height={276}
                  priority
                  className="block h-12 md:h-14 lg:h-16 w-auto shrink-0 select-none transition-all duration-500 brightness-0 invert group-hover:scale-110"
                />
              </Link>
            </div>

            <div className="flex lg:hidden ml-auto">
              <button
                type="button"
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen((v) => !v)}
                className="inline-flex items-center justify-center rounded-lg h-11 w-11 text-white hover:bg-black/10 transition-colors duration-200"
              >
                {mobileOpen ? <X size={16} aria-hidden /> : <Menu size={16} aria-hidden />}
              </button>
            </div>

            <div className="hidden lg:flex lg:items-center ml-auto space-x-4">
              {beforeProducts.map((l) => (
                <Link key={l.href} href={l.href} className={navItem} onFocus={() => setPanel(null)}>
                  <span className="relative">
                    {l.label}
                    <span className={underline} />
                  </span>
                </Link>
              ))}
              <button
                type="button"
                className={navItem}
                aria-expanded={panel === "products"}
                aria-controls="products-menu"
                onMouseEnter={() => setPanel("products")}
                onClick={() => setPanel(panel === "products" ? null : "products")}
              >
                <span className="inline-flex items-center gap-2">
                  <span className="relative">
                    Products
                    <span className={`${underline} ${panel === "products" ? "!scale-x-100 !origin-left" : ""}`} />
                  </span>
                  {panel === "products" ? <Minus size={12} aria-hidden /> : <Plus size={12} aria-hidden />}
                </span>
              </button>
              {afterProducts.map((l) => (
                <Link key={l.href} href={l.href} className={navItem} onFocus={() => setPanel(null)}>
                  <span className="relative">
                    {l.label}
                    <span className={underline} />
                  </span>
                </Link>
              ))}
            </div>

            <button
              type="button"
              aria-label="Open insights menu"
              aria-expanded={panel === "insights"}
              aria-controls="insights-menu"
              onClick={() => setPanel(panel === "insights" ? null : "insights")}
              className="hidden lg:flex h-20 lg:items-center lg:justify-center self-stretch rounded-none transition-all duration-200 min-w-[64px] lg:-mr-6 cursor-pointer bg-black text-white hover:bg-[#0F1B4D]"
            >
              <span className="px-4 block">
                <span className="p-2 block">
                <svg width="24" height="24" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  {[3, 8, 13, 18].flatMap((y) => [3, 10, 17].map((x) => <circle key={`${x}-${y}`} cx={x} cy={y - 1} r="1.1" />))}
                </svg>
                </span>
              </span>
            </button>
          </div>
        </nav>

        {/* Desktop mega menu */}
        <div
          id="products-menu"
          className={`hidden lg:block fixed inset-x-0 top-20 z-40 border-t-[2px] border-black/60 bg-black text-white transition-all duration-300 ${
            panel === "products" ? "opacity-100" : "opacity-0 pointer-events-none invisible"
          }`}
        >
          <div className="w-full max-w-7xl mx-auto px-6 lg:px-8 xl:px-12 pt-8 pb-[26px] relative">
            <div className="grid grid-cols-[277px_302px_302px_1fr]">
              {nav.productMenu.map((col, i) => (
                <div key={col.title} className={i === 0 ? "" : "border-l border-white/10 pl-10"}>
                  <h3 className="text-xs font-bold tracking-[0.2em] text-white/50 uppercase mb-2.5">{col.title}</h3>
                  <ul>
                    {col.items.map((it) => (
                      <li key={it.href}>
                        <Link href={it.href} onClick={() => setPanel(null)} className="block py-1.5 text-sm leading-5 text-white hover:underline underline-offset-4">
                          {it.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div
          id="insights-menu"
          className={`hidden lg:block fixed inset-x-0 top-20 z-40 border-t-[2px] border-black/60 bg-black text-white transition-all duration-300 ${
            panel === "insights" ? "opacity-100" : "opacity-0 pointer-events-none invisible"
          }`}
        >
          <div className="w-full max-w-7xl mx-auto px-6 lg:px-8 xl:px-12 pt-8 pb-[26px] relative">
            <div className="grid grid-cols-[704px_1fr]">
              <div>
                <h3 className="text-xs font-bold tracking-[0.2em] text-white/50 uppercase mb-2.5">{nav.insights.title}</h3>
                <ul>
                  {nav.insights.items.map((it) => (
                    <li key={it.href}>
                      <Link href={it.href} onClick={() => setPanel(null)} className="block py-1.5 text-sm leading-5 text-white hover:underline underline-offset-4">
                        {it.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-base text-white leading-relaxed max-w-md">{nav.insights.blurb}</p>
                <p className="text-xs text-white/60 mt-4 max-w-md">{nav.insights.blurbSub}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile / tablet menu (TODO: the live mobile menu was not inspected; this lists the same links) */}
        {mobileOpen && (
          <div className="lg:hidden bg-black text-white max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-white/10">
            <ul className="px-4 py-4 space-y-1">
              {nav.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} onClick={() => setMobileOpen(false)} className="block py-2 text-sm">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="px-4 pb-6 space-y-5 border-t border-white/10 pt-4">
              {[...nav.productMenu, nav.insights].map((col) => (
                <div key={col.title}>
                  <h3 className="text-[11px] font-bold tracking-[0.2em] text-white/50 uppercase mb-2">{col.title}</h3>
                  <ul>
                    {col.items.map((it) => (
                      <li key={it.href}>
                        <Link href={it.href} onClick={() => setMobileOpen(false)} className="block py-1.5 text-sm">
                          {it.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}
      </header>
    </div>
  );
}
