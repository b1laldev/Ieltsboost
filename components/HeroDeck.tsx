"use client";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

export type DeckItem = { src: string; alt: string; title: string; meta: string };

/** Swipeable stack of certificates: drag/swipe the top card away and the next one comes forward. */
export default function HeroDeck({ items, labels }: { items: DeckItem[]; labels: { aria: string; prev: string; next: string; swipe: string } }) {
  const n = items.length;
  const [order, setOrder] = useState(() => items.map((_, i) => i));
  const [drag, setDrag] = useState<{ i: number; x: number; y: number; fly?: number } | null>(null);
  const [snap, setSnap] = useState<number | null>(null);
  const [touched, setTouched] = useState(false);
  const st = useRef({ id: -1, x0: 0, y0: 0, t0: 0, moved: false, locked: false });
  const busy = useRef(false);
  const hover = useRef(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const advance = useCallback((dir: 1 | -1, fromDrag = false) => {
    if (busy.current) return;
    busy.current = true;
    const top = order[0];
    const finish = () => {
      setSnap(dir === 1 ? top : order[n - 1]);
      setOrder((o) => (dir === 1 ? [...o.slice(1), o[0]] : [o[n - 1], ...o.slice(0, n - 1)]));
      setDrag(null);
      requestAnimationFrame(() => requestAnimationFrame(() => { setSnap(null); busy.current = false; }));
    };
    if (dir === 1) {
      if (!fromDrag) setDrag({ i: top, x: 0, y: 0, fly: 1 });
      setTimeout(finish, 320);
    } else finish();
  }, [order, n]);

  // gentle auto-advance until the visitor interacts
  useEffect(() => {
    if (touched || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => { if (!hover.current && !document.hidden) advance(1); }, 4200);
    return () => clearInterval(id);
  }, [touched, advance]);

  const onDown = (e: React.PointerEvent, i: number) => {
    if (i !== order[0] || busy.current) return;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    st.current = { id: e.pointerId, x0: e.clientX, y0: e.clientY, t0: performance.now(), moved: false, locked: false };
    setTouched(true);
  };
  const onMove = (e: React.PointerEvent, i: number) => {
    const s = st.current;
    if (s.id !== e.pointerId) return;
    const dx = e.clientX - s.x0, dy = e.clientY - s.y0;
    if (!s.moved && Math.hypot(dx, dy) > 6) s.moved = true;
    if (s.moved) setDrag({ i, x: dx, y: dy * 0.25 });
  };
  const onUp = (e: React.PointerEvent, i: number) => {
    const s = st.current;
    if (s.id !== e.pointerId) return;
    s.id = -1;
    const dx = e.clientX - s.x0;
    const v = Math.abs(dx) / Math.max(performance.now() - s.t0, 1);
    if (!s.moved) { advance(1); return; } // tap
    if (Math.abs(dx) > 70 || v > 0.5) {
      setDrag({ i, x: Math.sign(dx) * 520, y: 20, fly: Math.sign(dx) });
      advance(1, true);
    } else setDrag(null);
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") { setTouched(true); advance(1); }
    if (e.key === "ArrowLeft") { setTouched(true); advance(-1); }
  };

  return (
    <div
      className="deck"
      ref={rootRef}
      role="group"
      aria-roledescription="carousel"
      aria-label={labels.aria}
      tabIndex={0}
      onKeyDown={onKey}
      onPointerEnter={(e) => { if (e.pointerType === "mouse") hover.current = true; }}
      onPointerLeave={() => { hover.current = false; }}
    >
      <div className="spin" aria-hidden="true">
        <svg viewBox="0 0 120 120"><defs><path id="spin-c" d="M60,60 m-47,0 a47,47 0 1,1 94,0 a47,47 0 1,1 -94,0" /></defs><text><textPath href="#spin-c" textLength="288" lengthAdjust="spacing">IELTS 8.0 · CELTA · CEFR C1 · </textPath></text></svg>
        <b>8.0</b>
      </div>
      <div className="deck-stage">
        {items.map((c, i) => {
          const d = order.indexOf(i);
          const dragging = drag?.i === i;
          const style: CSSProperties = { zIndex: n - d };
          if (dragging) {
            const fly = drag!.fly;
            const x = fly && drag!.x === 0 ? 520 : drag!.x;
            style.transform = `translate(${x}px, ${drag!.y}px) rotate(${x * 0.045}deg)`;
            if (fly) { style.opacity = 0; style.transition = "transform .32s cubic-bezier(.3,.7,.3,1), opacity .32s"; }
            else style.transition = "none";
          }
          return (
            <div
              key={c.src}
              className={`dk${snap === i ? " snap" : ""}${d === 0 ? " top" : ""}`}
              data-d={Math.min(d, 3)}
              style={style}
              onPointerDown={(e) => onDown(e, i)}
              onPointerMove={(e) => onMove(e, i)}
              onPointerUp={(e) => onUp(e, i)}
              onPointerCancel={() => { st.current.id = -1; setDrag(null); }}
              aria-hidden={d === 0 ? undefined : true}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={c.src} alt={c.alt} width="520" height="700" draggable={false} fetchPriority={i === 0 ? "high" : "auto"} decoding="async" />
            </div>
          );
        })}
      </div>
      <div className="deck-ui">
        <button type="button" className="dbtn" onClick={() => { setTouched(true); advance(-1); }} aria-label={labels.prev}>‹</button>
        <p className="deck-cap" aria-live="polite">
          <strong>{items[order[0]].title}</strong>
          <span>{items[order[0]].meta}</span>
        </p>
        <button type="button" className="dbtn" onClick={() => { setTouched(true); advance(1); }} aria-label={labels.next}>›</button>
      </div>
      <div className="deck-dots" aria-hidden="true">
        {items.map((_, i) => <i key={i} className={order[0] === i ? "on" : ""} />)}
      </div>
      <p className="deck-hint" aria-hidden="true">{labels.swipe}</p>
    </div>
  );
}
