"use client";
import { useState } from "react";
import type { Review } from "@/content/types";

export default function Quotes({ reviews }: { reviews: Review[] }) {
  const [i, setI] = useState(0);
  const r = reviews[i];
  if (!r) return null;
  const go = (d: number) => setI((i + d + reviews.length) % reviews.length);
  return (
    <div className="quotes">
      <figure aria-live="polite">
        <blockquote>“{r.quote}”</blockquote>
        <figcaption><strong>{r.name}</strong><span>{[r.company, r.platform && `${r.platform} review`, r.period].filter(Boolean).join(" · ")}</span></figcaption>
      </figure>
      <div className="qnav"><button onClick={() => go(-1)} aria-label="Previous review">←</button><span>{i + 1} of {reviews.length}</span><button onClick={() => go(1)} aria-label="Next review">→</button></div>
    </div>
  );
}
