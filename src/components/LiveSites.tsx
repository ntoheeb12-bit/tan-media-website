"use client";
import { useState } from "react";
import Icon from "./Icon";
import type { LiveSite } from "@/content/types";

export default function LiveSites({ sites }: { sites: LiveSite[] }) {
  const [on, setOn] = useState<string | null>(null);
  return (
    <ul className="lives">{sites.map((s) => (
      <li key={s.url} className={on === s.url ? "on" : ""}>
        <div className="live-win">
          <span className="bar" aria-hidden="true"><i /><i /><i /><em>{new URL(s.url).hostname.replace("www.", "")}</em></span>
          {on === s.url ? <iframe src={s.url} title={s.name} sandbox="allow-scripts allow-same-origin allow-popups" />
            : <button type="button" onClick={() => setOn(s.url)}><Icon name="monitor" size={30} />Preview here</button>}
        </div>
        <p><strong>{s.name}</strong><small>{s.note}</small></p>
        <a href={s.url} target="_blank" rel="noopener noreferrer" className="more">Open live page →</a>
      </li>
    ))}</ul>
  );
}
