"use client";
import { useEffect, useState } from "react";

/** Phone-only floating button: appears after the hero, hides near the contact section. */
export default function StickyCta({ href, label }: { href: string; label: string }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const hero = document.getElementById("top"), contact = document.getElementById("contact");
    if (!hero || !contact || !("IntersectionObserver" in window)) return;
    let heroOut = false, contactIn = false;
    const upd = () => setShow(heroOut && !contactIn);
    const a = new IntersectionObserver(([e]) => { heroOut = !e.isIntersecting; upd(); }, { threshold: 0.05 });
    const b = new IntersectionObserver(([e]) => { contactIn = e.isIntersecting; upd(); }, { threshold: 0.2 });
    a.observe(hero); b.observe(contact);
    return () => { a.disconnect(); b.disconnect(); };
  }, []);
  return (
    <a className="sticky-cta" data-show={show} href={href} target="_blank" rel="noopener" tabIndex={show ? 0 : -1} aria-hidden={!show}>
      {label} <span aria-hidden="true">→</span>
    </a>
  );
}
