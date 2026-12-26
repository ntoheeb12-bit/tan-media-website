"use client";
import { useRef, useState } from "react";
import type { Work } from "@/content/types";

/** Portfolio screenshots: a moving strip or a filterable grid, both opening a full view. */
export default function Shots({ works, mode = "strip", filters = false }: { works: Work[]; mode?: "strip" | "grid"; filters?: boolean }) {
  const cats = ["All", ...Array.from(new Set(works.map((w) => w.category)))];
  const [cat, setCat] = useState("All");
  const [open, setOpen] = useState<Work | null>(null);
  const dlg = useRef<HTMLDialogElement>(null);
  const shown = works.filter((w) => cat === "All" || w.category === cat);
  const show = (w: Work) => { setOpen(w); dlg.current?.showModal(); requestAnimationFrame(() => dlg.current?.querySelector(".lb-body")?.scrollTo(0, 0)); };
  const card = (w: Work, copy = false) => (
    <li key={w.id + (copy ? "-b" : "")} aria-hidden={copy || undefined}>
      <button type="button" className="frame" onClick={() => show(w)} tabIndex={copy ? -1 : 0}>
        <span className="bar" aria-hidden="true"><i /><i /><i /></span>
        <span className="win"><img src={w.image} alt={copy ? "" : w.title} loading="lazy" draggable={false} /></span>
        <span className="cap"><strong>{w.title}</strong><small>{w.category}</small></span>
      </button>
    </li>
  );
  if (!works.length) return null;
  return (
    <>
      {filters && <div className="filters" role="group" aria-label="Filter screenshots">{cats.map((c) => <button key={c} type="button" aria-pressed={c === cat} onClick={() => setCat(c)}>{c}</button>)}</div>}
      {mode === "grid" || works.length < 5 ? <ul className="shotgrid">{shown.map((w) => card(w))}</ul> : (
        <div className="marquee shots"><div className="track" style={{ animationDuration: `${works.length * 4.5}s` }}>
          <ul>{works.map((w) => card(w))}</ul><ul>{works.map((w) => card(w, true))}</ul>
        </div></div>
      )}
      <dialog ref={dlg} className="lb" onClose={() => setOpen(null)} onClick={(e) => e.target === dlg.current && dlg.current?.close()} aria-label={open?.title}>
        <div className="lb-head"><strong>{open?.title}</strong><button type="button" onClick={() => dlg.current?.close()}>Close ✕</button></div>
        <div className="lb-body" onContextMenu={(e) => e.preventDefault()}>{open && <img src={open.image} alt={open.title} draggable={false} />}</div>
      </dialog>
    </>
  );
}
