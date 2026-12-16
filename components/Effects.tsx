"use client";
import { useEffect } from "react";

/** Scroll progress, hero spotlight, header state and nav scroll-spy. Writes CSS variables / attributes only (no re-renders). */
export default function Effects({ topLabel }: { topLabel: string }) {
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
        root.toggleAttribute("data-far", scrollY > 900);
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

    // pointer effects (mouse only): card glow, magnetic buttons, trailing cursor ring
    const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
    const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
    const cur = document.querySelector<HTMLElement>(".cur");
    let tx = 0, ty = 0, cx = 0, cy = 0, crAF = 0, mag: HTMLElement | null = null;
    const loop = () => {
      cx += (tx - cx) * 0.2; cy += (ty - cy) * 0.2;
      if (cur) cur.style.transform = `translate3d(${cx}px,${cy}px,0)`;
      crAF = Math.abs(tx - cx) + Math.abs(ty - cy) > 0.5 ? requestAnimationFrame(loop) : 0;
    };
    const GLOW = ".cert,.sc-card,.fact,.faq details,.stats > div,.dbtn";
    const MAG = ".btn,.theme,.dbtn,.pw";
    const HOT = "a,button,summary,.sc-card,.cert,.dk";
    const onPoint = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const t = e.target as Element | null;
      const g = t?.closest?.(GLOW) as HTMLElement | null;
      if (g) { const r = g.getBoundingClientRect(); g.style.setProperty("--px", `${e.clientX - r.left}px`); g.style.setProperty("--py", `${e.clientY - r.top}px`); }
      if (!calm) {
        const m = t?.closest?.(MAG) as HTMLElement | null;
        if (mag && mag !== m) { mag.style.translate = ""; mag = null; }
        if (m) { const r = m.getBoundingClientRect(); m.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.22}px ${(e.clientY - r.top - r.height / 2) * 0.32}px`; mag = m; }
      }
      if (cur) {
        tx = e.clientX; ty = e.clientY;
        if (!root.hasAttribute("data-cur")) { cx = tx; cy = ty; root.setAttribute("data-cur", ""); }
        cur.toggleAttribute("data-hot", !!t?.closest?.(HOT));
        if (!crAF) crAF = requestAnimationFrame(loop);
      }
    };
    const onLeave = () => { root.removeAttribute("data-cur"); if (mag) { mag.style.translate = ""; mag = null; } };
    if (fine) { addEventListener("pointermove", onPoint, { passive: true }); document.addEventListener("pointerleave", onLeave); }

    return () => {
      cancelAnimationFrame(raf); cancelAnimationFrame(crAF); io.disconnect();
      removeEventListener("pointermove", onPoint);
      document.removeEventListener("pointerleave", onLeave);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      hero?.removeEventListener("pointermove", onMove);
    };
  }, []);
  return (
    <>
      <div className="progress" aria-hidden="true" />
      <div className="cur" aria-hidden="true" />
      <button type="button" className="totop" aria-label={topLabel} onClick={() => scrollTo({ top: 0, behavior: "smooth" })}>↑</button>
    </>
  );
}
