"use client";
import { useEffect, useRef } from "react";

export type LbItem = { src: string; alt: string; caption: string };

/** Shared modal viewer: arrows, keyboard, swipe left/right, backdrop click to close. */
export type LbLabels = { close: string; prev: string; next: string; viewer: string };

export default function Lightbox({
  items, index, onClose, onStep, labels,
}: { items: LbItem[]; index: number | null; onClose: () => void; onStep: (n: number) => void; labels: LbLabels }) {
  const ref = useRef<HTMLDialogElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (index !== null && !d.open) d.showModal();
    if (index === null && d.open) d.close();
  }, [index]);

  const cur = index !== null ? items[index] : null;

  return (
    <dialog
      ref={ref}
      className="lb"
      aria-label={labels.viewer}
      onClose={onClose}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      onKeyDown={(e) => { if (e.key === "ArrowRight") onStep(1); if (e.key === "ArrowLeft") onStep(-1); }}
      onTouchStart={(e) => { const t = e.touches[0]; start.current = { x: t.clientX, y: t.clientY }; }}
      onTouchEnd={(e) => {
        const s = start.current; start.current = null;
        if (!s) return;
        const t = e.changedTouches[0];
        const dx = t.clientX - s.x, dy = t.clientY - s.y;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) onStep(dx < 0 ? 1 : -1);
        else if (dy > 110 && Math.abs(dy) > Math.abs(dx) * 1.6) onClose();
      }}
    >
      {cur && (
        <div className="lb-in">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={cur.src} alt={cur.alt} draggable={false} />
          <p>{cur.caption}</p>
          <button type="button" className="x" onClick={onClose} aria-label={labels.close}>×</button>
          <button type="button" className="nav prev" onClick={() => onStep(-1)} aria-label={labels.prev}>‹</button>
          <button type="button" className="nav next" onClick={() => onStep(1)} aria-label={labels.next}>›</button>
        </div>
      )}
    </dialog>
  );
}
