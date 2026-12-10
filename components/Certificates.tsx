"use client";
import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";

export type Cert = { src: string; alt: string; title: string; meta: string };

export default function Certificates({ items }: { items: Cert[] }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open !== null && !d.open) d.showModal();
    if (open === null && d.open) d.close();
  }, [open]);

  const cur = open !== null ? items[open] : null;
  const step = (n: number) => setOpen((i) => (i === null ? i : (i + n + items.length) % items.length));

  return (
    <>
      <div className="certs">
        {items.map((c, i) => (
          <Reveal key={c.src} delay={i * 110} as="figure">
            <button type="button" className="cert" onClick={() => setOpen(i)} aria-label={`Enlarge: ${c.title}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={c.src} alt={c.alt} loading="lazy" decoding="async" />
              <span className="zoom" aria-hidden="true">+</span>
            </button>
            <figcaption><strong>{c.title}</strong><span>{c.meta}</span></figcaption>
          </Reveal>
        ))}
      </div>
      <dialog
        ref={ref}
        className="lb"
        aria-label="Certificate"
        onClose={() => setOpen(null)}
        onClick={(e) => { if (e.target === e.currentTarget) setOpen(null); }}
        onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}
      >
        {cur && (
          <div className="lb-in">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={cur.src} alt={cur.alt} />
            <p>{cur.title} · {cur.meta}</p>
            <button type="button" className="x" onClick={() => setOpen(null)} aria-label="Close">×</button>
            <button type="button" className="nav prev" onClick={() => step(-1)} aria-label="Previous">‹</button>
            <button type="button" className="nav next" onClick={() => step(1)} aria-label="Next">›</button>
          </div>
        )}
      </dialog>
    </>
  );
}
