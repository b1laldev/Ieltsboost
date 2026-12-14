"use client";
import { useEffect, useState } from "react";

const LINKS = [
  ["#about", "About"],
  ["#certificates", "Certificates"],
  ["#students", "Students"],
  ["#faq", "FAQ"],
  ["#contact", "Contact"],
] as const;

export default function MobileMenu({ telegram }: { telegram: string }) {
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
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((o) => !o)}
      >
        <i /><i />
      </button>
      <div id="mobile-menu" className="mmenu" data-open={open} inert={!open} onClick={(e) => { if ((e.target as HTMLElement).closest("a")) setOpen(false); }}>
        <div className="mm-links" role="navigation" aria-label="Mobile">
          {LINKS.map(([h, t], i) => (
            <a key={h} href={h} style={{ ["--i" as string]: i }}>{t}</a>
          ))}
        </div>
        <a className="btn" href={telegram} target="_blank" rel="noopener">Join offline courses <span aria-hidden="true">→</span></a>
      </div>
    </>
  );
}
