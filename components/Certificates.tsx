"use client";
import { useState } from "react";
import Reveal from "./Reveal";
import Lightbox, { type LbLabels } from "./Lightbox";

export type Cert = { src: string; sm: string; alt: string; title: string; meta: string };

export default function Certificates({ items, enlarge, labels }: { items: Cert[]; enlarge: string; labels: LbLabels }) {
  const [open, setOpen] = useState<number | null>(null);
  const step = (n: number) => setOpen((i) => (i === null ? i : (i + n + items.length) % items.length));

  return (
    <>
      <div className="certs">
        {items.map((c, i) => (
          <Reveal key={c.src} delay={i * 110} as="figure">
            <button type="button" className="cert" onClick={() => setOpen(i)} aria-label={`${enlarge}: ${c.title}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={c.sm} alt={c.alt} width="520" height="740" loading="lazy" decoding="async" />
              <span className="zoom" aria-hidden="true">+</span>
            </button>
            <figcaption><strong>{c.title}</strong><span>{c.meta}</span></figcaption>
          </Reveal>
        ))}
      </div>
      <Lightbox
        items={items.map((c) => ({ src: c.src, alt: c.alt, caption: `${c.title} · ${c.meta}` }))}
        index={open}
        onClose={() => setOpen(null)}
        onStep={step}
        labels={labels}
      />
    </>
  );
}
