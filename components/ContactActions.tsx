"use client";
import { useEffect, useState } from "react";

export default function ContactActions({ handle, url, title, labels }: { handle: string; url: string; title: string; labels: { copy: string; copied: string; share: string; channel: string } }) {
  const [copied, setCopied] = useState(false);
  const [canShare, setCanShare] = useState(false);
  useEffect(() => { setCanShare(typeof navigator.share === "function"); }, []);

  const copy = async () => {
    try { await navigator.clipboard.writeText(handle); } catch {
      const t = document.createElement("textarea"); t.value = handle; document.body.appendChild(t); t.select(); try { document.execCommand("copy"); } catch {} t.remove();
    }
    setCopied(true); setTimeout(() => setCopied(false), 1800);
  };
  const share = () => navigator.share({ title, url: location.origin + location.pathname }).catch(() => {});

  return (
    <div className="actions sub">
      <button type="button" className="btn ghost" onClick={copy} aria-live="polite">{copied ? labels.copied : labels.copy}</button>
      {canShare && <button type="button" className="btn ghost" onClick={share}>{labels.share}</button>}
      <a className="btn ghost" href={url} target="_blank" rel="noopener">{labels.channel}</a>
    </div>
  );
}
