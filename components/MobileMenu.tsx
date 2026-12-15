"use client";
import { useEffect, useState } from "react";

export default function MobileMenu({ telegram, links, cta, labels }: { telegram: string; links: [string, string][]; cta: string; labels: { open: string; close: string; menu: string } }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.documentElement.toggleAttribute("data-menu", open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button
        type="button"
        className="burger"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? labels.close : labels.open}
        onClick={() => setOpen((o) => !o)}
      >
        <i /><i />
      </button>
      <div id="mobile-menu" className="mmenu" data-open={open} inert={!open} onClick={(e) => { if ((e.target as HTMLElement).closest("a")) setOpen(false); }}>
        <div className="mm-links" role="navigation" aria-label={labels.menu}>
          {links.map(([h, t], i) => (
            <a key={h} href={h} style={{ ["--i" as string]: i }}>{t}</a>
          ))}
        </div>
        <a className="btn" href={telegram} target="_blank" rel="noopener">{cta} <span aria-hidden="true">→</span></a>
      </div>
    </>
  );
}
