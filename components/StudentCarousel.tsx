"use client";
import { useEffect, useRef, useState } from "react";
import type { Student } from "@/lib/students";
import Lightbox, { type LbLabels } from "./Lightbox";

type Item = Student & { thumb: string; full: string };

const SPEED = 38; // px per second

/** Auto-scrolling, swipeable, endlessly looping strip. */
export type StudentLabels = {
  region: string; result: string; overall: string; open: string; retake: string; months: string[];
  skills: { l: string; r: string; w: string; s: string };
};

export default function StudentCarousel({ items, labels, lb }: { items: Item[]; labels: StudentLabels; lb: LbLabels }) {
  const box = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const date = (d: string) => { const [y, m] = d.split("-"); return `${labels.months[+m - 1]} ${y}`; };
  const alt = (s: Item) => `${labels.result}: ${labels.overall} ${s.overall}, ${labels.skills.l} ${s.l}, ${labels.skills.r} ${s.r}, ${labels.skills.w} ${s.w}, ${labels.skills.s} ${s.s}, ${date(s.date)}`;

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let pos = el.scrollLeft, last = 0, raf = 0, pausedUntil = 0, visible = true, hovering = false;
    let drag: { x: number; left: number; moved: boolean } | null = null;
    const half = () => (el.querySelectorAll("ul")[1] as HTMLElement | undefined)?.offsetLeft || el.scrollWidth / 2;
    const pause = (ms = 2200) => { pausedUntil = performance.now() + ms; };

    const tick = (t: number) => {
      const dt = Math.min(t - (last || t), 64); last = t;
      if (visible && !hovering && !drag && t > pausedUntil && !document.hidden) {
        pos += (SPEED * dt) / 1000;
        const h = half();
        if (pos >= h) pos -= h;
        el.scrollLeft = pos;
      }
      raf = requestAnimationFrame(tick);
    };
    const onScroll = () => {
      if (reduce) return;
      const h = half();
      if (el.scrollLeft >= h) el.scrollLeft -= h;
      else if (el.scrollLeft <= 0) el.scrollLeft += h;
      pos = el.scrollLeft;
    };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.05 });
    io.observe(el);

    const onDown = (e: PointerEvent) => {
      pause();
      if (e.pointerType !== "mouse") return; // touch uses native scrolling
      drag = { x: e.clientX, left: el.scrollLeft, moved: false };
      el.setPointerCapture(e.pointerId);
      el.classList.add("grab");
    };
    const onMove = (e: PointerEvent) => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      if (Math.abs(dx) > 4) drag.moved = true;
      el.scrollLeft = drag.left - dx;
    };
    const onUp = () => { if (drag) { const m = drag.moved; drag = null; el.classList.remove("grab"); if (m) { el.dataset.dragged = "1"; setTimeout(() => delete el.dataset.dragged, 60); } } pause(1200); };
    const enter = (e: PointerEvent) => { if (e.pointerType === "mouse") hovering = true; };
    const leave = () => { hovering = false; pause(600); };

    if (!reduce) raf = requestAnimationFrame(tick);
    el.addEventListener("scroll", onScroll, { passive: true });
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("touchstart", () => pause(3000), { passive: true });
    el.addEventListener("wheel", () => pause(), { passive: true });
    el.addEventListener("focusin", () => pause(4000));
    return () => {
      cancelAnimationFrame(raf); io.disconnect();
      el.removeEventListener("scroll", onScroll);
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  const step = (n: number) => setOpen((i) => (i === null ? i : (i + n + items.length) % items.length));

  return (
    <>
      <div className="sc" ref={box} role="region" aria-label={labels.region} tabIndex={-1}>
        <div className="sc-track">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1 ? true : undefined}>
              {items.map((s, i) => (
                <li key={s.id}>
                  <button
                    type="button"
                    className="sc-card"
                    tabIndex={copy === 1 ? -1 : 0}
                    onClick={(e) => { if ((e.currentTarget.closest(".sc") as HTMLElement)?.dataset.dragged) return; setOpen(i); }}
                    aria-label={`${labels.open} ${s.overall}`}
                  >
                    <span className="sc-img">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={s.thumb} alt={copy === 0 ? alt(s) : ""} width="440" height="620" loading="lazy" decoding="async" draggable={false} />
                    </span>
                    <span className="sc-meta">
                      <b>{s.overall}</b>
                      <span>
                        <em>{labels.overall} · {date(s.date)}</em>
                        <small>L {s.l} · R {s.r} · W {s.w} · S {s.s}</small>
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <Lightbox
        items={items.map((s) => ({ src: s.full, alt: alt(s), caption: `${labels.overall} ${s.overall} · L ${s.l} · R ${s.r} · W ${s.w} · S ${s.s} · ${date(s.date)}${s.retake ? ` · ${labels.retake}` : ""}` }))}
        index={open}
        onClose={() => setOpen(null)}
        onStep={step}
        labels={lb}
      />
    </>
  );
}
