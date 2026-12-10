"use client";
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

export default function Reveal({
  children, delay = 0, as: Tag = "div", className = "",
}: { children: ReactNode; delay?: number; as?: "div" | "li" | "section" | "figure"; className?: string }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) { el.classList.add("in"); return; }
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const T = Tag as "div";
  return (
    <T ref={ref as never} className={`rv ${className}`} style={{ "--d": `${delay}ms` } as CSSProperties}>
      {children}
    </T>
  );
}
