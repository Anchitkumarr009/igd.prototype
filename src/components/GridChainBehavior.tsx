"use client";

import { useEffect } from "react";

/**
 * Progressive enhancement for the GRID Chain section. Renders nothing; the server HTML already shows the
 * first chapter as active. It (1) tracks the active chapter, (2) writes the scroll progress `--p` used by the
 * progress lines, and (3) moves focus to the products heading for the "Skip GRID Chain" link.
 */
export function GridChainBehavior() {
  useEffect(() => {
    const root = document.getElementById("grid-chain");
    if (!root) return;
    const chapters = Array.from(root.querySelectorAll<HTMLElement>(".gc-chapter"));
    const links = Array.from(root.querySelectorAll<HTMLElement>("[data-gc-link]"));
    const layers = Array.from(root.querySelectorAll<HTMLElement>("[data-layer]"));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    const setActive = (id: string) => {
      chapters.forEach((c) => c.setAttribute("data-active", String(c.id === id)));
      layers.forEach((l) => l.setAttribute("data-on", String(l.dataset.layer === id)));
      links.forEach((a) => {
        if (a.dataset.gcLink === id) a.setAttribute("aria-current", "step");
        else a.removeAttribute("aria-current");
      });
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive((e.target as HTMLElement).id);
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    chapters.forEach((c) => io.observe(c));

    const indexItems = links.map((a) => a.parentElement as HTMLElement);
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      chapters.forEach((c, i) => {
        const r = c.getBoundingClientRect();
        const p = reduce.matches ? +(r.top < 0.5 * vh) : Math.min(1, Math.max(0, (0.65 * vh - r.top) / r.height));
        c.style.setProperty("--p", String(p));
        indexItems[i]?.style.setProperty("--p", String(p));
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    const skip = root.querySelector<HTMLAnchorElement>("[data-gc-skip]");
    const onSkip = (e: Event) => {
      const target = document.getElementById(skip?.getAttribute("href")?.slice(1) ?? "");
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: reduce.matches ? "auto" : "smooth" });
      target.focus({ preventScroll: true });
      history.replaceState(null, "", `#${target.id}`);
    };
    skip?.addEventListener("click", onSkip);

    return () => {
      io.disconnect();
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      skip?.removeEventListener("click", onSkip);
    };
  }, []);

  return null;
}
