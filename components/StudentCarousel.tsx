"use client";
import { useEffect, useRef, useState } from "react";
import type { Student } from "@/lib/students";

type Item = Student & { thumb: string; full: string };

export default function StudentCarousel({ items }: { items: Item[] }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open !== null && !d.open) d.showModal();
    if (open === null && d.open) d.close();
  }, [open]);

  const step = (n: number) => setOpen((i) => (i === null ? i : (i + n + items.length) % items.length));
  const cur = open !== null ? items[open] : null;
  const alt = (s: Item) => `IELTS Academic result: overall ${s.overall}, Listening ${s.l}, Reading ${s.r}, Writing ${s.w}, Speaking ${s.s}, ${s.date}`;

  return (
    <>
      <div className="sc" role="region" aria-label="Student IELTS certificates">
        <div className="sc-track">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1 ? true : undefined}>
              {items.map((s, i) => (
                <li key={s.id}>
                  <button
                    type="button"
                    className="sc-card"
                    tabIndex={copy === 1 ? -1 : 0}
                    onClick={() => setOpen(i)}
                    aria-label={`Open certificate, overall ${s.overall}`}
                  >
                    <span className="sc-img">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={s.thumb} alt={copy === 0 ? alt(s) : ""} loading="lazy" decoding="async" />
                    </span>
                    <span className="sc-meta">
                      <b>{s.overall}</b>
                      <span>
                        <em>Overall · {s.date}</em>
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
      <dialog
        ref={ref}
        className="lb"
        aria-label="Student certificate"
        onClose={() => setOpen(null)}
        onClick={(e) => { if (e.target === e.currentTarget) setOpen(null); }}
        onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}
      >
        {cur && (
          <div className="lb-in">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={cur.full} alt={alt(cur)} />
            <p>Overall {cur.overall} · L {cur.l} · R {cur.r} · W {cur.w} · S {cur.s} · {cur.date}{cur.note ? ` · ${cur.note}` : ""}</p>
            <button type="button" className="x" onClick={() => setOpen(null)} aria-label="Close">×</button>
            <button type="button" className="nav prev" onClick={() => step(-1)} aria-label="Previous">‹</button>
            <button type="button" className="nav next" onClick={() => step(1)} aria-label="Next">›</button>
          </div>
        )}
      </dialog>
    </>
  );
}
