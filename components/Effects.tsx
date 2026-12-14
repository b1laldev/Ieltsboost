"use client";
import { useEffect } from "react";

/** Scroll progress, hero spotlight, header state and nav scroll-spy. Writes CSS variables / attributes only (no re-renders). */
export default function Effects() {
  useEffect(() => {
    const root = document.documentElement;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const h = root.scrollHeight - innerHeight;
        root.style.setProperty("--progress", h > 0 ? String(scrollY / h) : "0");
        root.style.setProperty("--sy", String(Math.min(scrollY, 900)));
        root.toggleAttribute("data-scrolled", scrollY > 8);
      });
    };
    const hero = document.querySelector<HTMLElement>(".hero");
    const onMove = (e: PointerEvent) => {
      if (!hero || e.pointerType !== "mouse") return;
      const r = hero.getBoundingClientRect();
      hero.style.setProperty("--mx", `${e.clientX - r.left}px`);
      hero.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    hero?.addEventListener("pointermove", onMove);

    // scroll-spy
    const links = new Map<string, HTMLAnchorElement[]>();
    document.querySelectorAll<HTMLAnchorElement>(".navbar nav a, .mm-links a").forEach((a) => {
      const id = a.getAttribute("href")?.slice(1) || "";
      links.set(id, [...(links.get(id) || []), a]);
    });
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        links.forEach((arr, id) => arr.forEach((a) => (id === e.target.id ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"))));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    links.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });

    return () => {
      cancelAnimationFrame(raf); io.disconnect();
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      hero?.removeEventListener("pointermove", onMove);
    };
  }, []);
  return <div className="progress" aria-hidden="true" />;
}
