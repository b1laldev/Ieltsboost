"use client";
import { useEffect } from "react";

/** Scroll progress bar + pointer spotlight on the hero. Pure CSS variables, no re-renders. */
export default function Effects() {
  useEffect(() => {
    const root = document.documentElement;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const h = root.scrollHeight - innerHeight;
        root.style.setProperty("--progress", h > 0 ? String(scrollY / h) : "0");
        root.toggleAttribute("data-scrolled", scrollY > 8);
      });
    };
    const hero = document.querySelector<HTMLElement>(".hero");
    const onMove = (e: PointerEvent) => {
      if (!hero || e.pointerType === "touch") return;
      const r = hero.getBoundingClientRect();
      hero.style.setProperty("--mx", `${e.clientX - r.left}px`);
      hero.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    hero?.addEventListener("pointermove", onMove);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      hero?.removeEventListener("pointermove", onMove);
    };
  }, []);
  return <div className="progress" aria-hidden="true" />;
}
