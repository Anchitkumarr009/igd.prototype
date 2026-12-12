"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

interface Item {
  id: string;
  title: string;
}

/**
 * Bottom pill navigation shown on desktop (lg+) after scrolling 300px. Built from the page's
 * `h2[id]` headings and their `data-nav-title`, like the original.
 */
export function SectionNavigator() {
  const [items, setItems] = useState<Item[]>([]);
  const [active, setActive] = useState("");
  const [visible, setVisible] = useState(false);
  const [bottom, setBottom] = useState(24);
  const wrapRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    const heads = Array.from(document.querySelectorAll<HTMLElement>("h2[id]"));
    const list = heads.map((h) => ({
      id: h.id,
      title: h.getAttribute("data-nav-title") || (h.textContent ?? "").split(" ").slice(0, 2).join(" "),
    }));
    // Headings only exist after hydration, so reading them in an effect is intentional.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setItems(list);
    if (list.length) setActive((a) => a || list[0].id);

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive((e.target as HTMLElement).id)),
      { threshold: 0.5, rootMargin: "-100px 0px -50% 0px" },
    );
    heads.forEach((h) => io.observe(h));

    const footer = document.querySelector("footer");
    let ticking = false;
    const update = () => {
      setVisible(window.scrollY > 300 && list.length > 0);
      const gap = 24;
      const h = wrapRef.current?.offsetHeight ?? 0;
      if (!footer || !h) return setBottom(gap);
      const top = footer.getBoundingClientRect().top;
      const limit = window.innerHeight - gap - h;
      setBottom(top >= limit ? gap : window.innerHeight - h - top + gap);
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        update();
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("load", onScroll);
    update();
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("load", onScroll);
    };
  }, []);

  // keep the active pill in view inside the scrollable nav
  useEffect(() => {
    const nav = navRef.current;
    const btn = btnRefs.current[active];
    if (!visible || !nav || !btn) return;
    const max = nav.scrollWidth - nav.clientWidth;
    if (max <= 0) return;
    const left = Math.min(Math.max(btn.offsetLeft - nav.clientWidth / 2 + btn.clientWidth / 2, 0), max);
    nav.scrollTo({ left, behavior: "smooth" });
  }, [active, visible]);

  const go = (id: string) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.3, behavior: "smooth" });
  };

  if (!items.length) return null;
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          ref={wrapRef}
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="fixed left-0 right-0 z-40 hidden lg:flex justify-center items-center pointer-events-none"
          style={{ bottom }}
        >
          <nav
            ref={navRef}
            aria-label="Page sections"
            className="bg-[#0F1B4D]/90 backdrop-blur-md border border-white/10 px-2 py-1.5 flex items-center gap-1 shadow-2xl pointer-events-auto max-w-[95vw] md:max-w-4xl mx-auto rounded-full overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {items.map((it) => (
              <motion.button
                key={it.id}
                type="button"
                aria-current={active === it.id ? "true" : undefined}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => go(it.id)}
                ref={(el) => {
                  btnRefs.current[it.id] = el;
                }}
                className={`px-4 py-1.5 rounded-full text-[10px] sm:text-xs font-bold tracking-widest transition-all duration-300 flex-shrink-0 whitespace-nowrap uppercase ${
                  active === it.id
                    ? "bg-white text-black shadow-[0_0_15px_rgba(255,255,255,0.3)]"
                    : "text-white/60 hover:text-white hover:bg-white/10"
                }`}
              >
                {it.title}
              </motion.button>
            ))}
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
