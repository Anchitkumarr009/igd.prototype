import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
import { footer } from "@/data/site";
import { SocialIcon } from "./Icon";

const linkCls =
  "text-xs md:text-sm text-white/80 hover:text-white transition-colors duration-300 flex items-center gap-2 group";
const bullet = "w-1 h-1 bg-white/20 group-hover:bg-white transition-colors";
const eyebrow = "text-[10px] font-black tracking-widest text-white/50 uppercase mb-1";

function LinkList({ items }: { items: { label: string; href: string }[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((i) => (
        <li key={i.href}>
          <Link href={i.href} className={linkCls}>
            <span className={bullet} aria-hidden="true" />
            {i.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Footer() {
  const f = footer;
  return (
    <footer className="relative bg-linear-to-br from-[#0a1a3d] via-[#0F1B4D] to-black text-white overflow-hidden">
      <div className="absolute inset-0" aria-hidden="true">
        <div
          className="h-full w-full opacity-[0.08]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(140,122,54,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(140,122,54,0.3) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>
      <div className="absolute top-0 left-0 w-64 h-64 border-r border-b border-white/5" aria-hidden="true" />
      <div className="absolute bottom-0 right-0 w-64 h-64 border-l border-t border-white/5" aria-hidden="true" />

      <div className="relative z-10 w-full px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-10 lg:gap-12 pb-10 md:pb-12 border-b border-white/5">
          <div className="lg:col-span-5">
            <Link href="/" className="inline-block mb-6 group" aria-label="IG Defence home">
              <Image
                src="/images/brand/IGDefence.png"
                alt="IG Defence"
                width={1080}
                height={276}
                className="h-14 md:h-16 w-auto brightness-0 invert group-hover:scale-105 transition-transform duration-300"
              />
            </Link>
            <p className="text-base md:text-lg text-white leading-relaxed md:leading-7 mb-4 max-w-md">{f.tagline}</p>
            <p className="text-sm text-white leading-relaxed max-w-md">{f.descriptor}</p>

            <div className="mt-6 space-y-4">
              {f.contacts.map((c) => (
                <div key={c.href}>
                  <p className={eyebrow}>{c.label}</p>
                  <a href={c.href} className="text-sm text-white hover:underline transition-colors">
                    {c.value}
                  </a>
                </div>
              ))}
              <a href={f.phone.href} className="flex items-center gap-3 text-white transition-colors group">
                <Phone size={16} aria-hidden />
                <span className="text-sm">{f.phone.value}</span>
              </a>
              <div>
                <p className={eyebrow}>Corporate Address</p>
                <address className="not-italic text-sm text-white leading-relaxed max-w-md">
                  {f.address[0]}
                  <br />
                  {f.address[1]}
                </address>
              </div>
              <div className="pt-4">
                <p className="text-[10px] font-black tracking-widest text-white/50 uppercase mb-3">{f.join.title}</p>
                <p className="text-sm text-white leading-relaxed mb-4">{f.join.text}</p>
                <a
                  href={f.join.cta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center bg-white text-black hover:bg-[#e5e5e5] text-xs font-black tracking-[0.2em] px-6 py-4 rounded-xl transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_40px_rgba(255,255,255,0.2)]"
                >
                  {f.join.cta.label}
                </a>
              </div>
            </div>
          </div>

          <nav aria-label="Footer" className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-8">
            <div className="md:col-span-2">
              {f.productColumns.map((col) => (
                <div key={col.title} className="mb-6">
                  <h3 className="text-xs md:text-sm font-black tracking-wider mb-4 text-white">{col.title}</h3>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2.5">
                    {col.items.map((i) => (
                      <li key={i.href}>
                        <Link href={i.href} className={linkCls}>
                          <span className={bullet} aria-hidden="true" />
                          {i.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div>
              <h3 className="text-xs md:text-sm font-black tracking-wider mb-4 text-white">{f.company.title}</h3>
              <LinkList items={f.company.items} />
            </div>
            <div>
              <h3 className="text-xs md:text-sm font-black tracking-wider mb-4 text-white">{f.resources.title}</h3>
              <LinkList items={f.resources.items} />
            </div>
            <div>
              <h3 className="text-xs md:text-sm font-black tracking-wider mb-4 text-white">{f.social.title}</h3>
              <div className="space-y-3">
                {f.social.items.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-xs md:text-sm text-white/80 hover:text-white transition-colors group"
                  >
                    <SocialIcon name={s.icon} />
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </nav>
        </div>

        <div className="pt-6 md:pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-4 text-xs font-mono text-white">
            <span>{f.legal[0]}</span>
            <span className="w-1 h-1 bg-white/20 rounded-full" aria-hidden="true" />
            <span>{f.legal[1]}</span>
          </div>
          <div className="flex items-center gap-4 text-xs font-mono text-white">
            <span>{f.motto}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
