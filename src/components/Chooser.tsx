"use client";
import Link from "next/link";
import { Fragment, useState } from "react";
import Icon from "./Icon";
import ServiceVisual from "./ServiceVisual";
import { serviceHref } from "@/lib/site";
import type { Service } from "@/content/types";

/** "What do you need help with?" On phones the answer opens right under the tapped button. */
export default function Chooser({ services }: { services: Service[] }) {
  const [sel, setSel] = useState<string | null>(null);
  const s = services.find((x) => x.slug === sel) ?? services[0];
  if (!s) return null;
  const pick = (slug: string) => {
    setSel(slug);
    if (matchMedia("(max-width: 899px)").matches) setTimeout(() => document.getElementById(`a-${slug}`)?.scrollIntoView({ block: "start", behavior: "smooth" }), 80);
  };
  const answer = (x: Service, id: string) => (
    <div className="answer-in" id={id}>
      <ServiceVisual kind={x.visual} image={x.image} />
      <p className="kicker">We can help with</p>
      <h3>{x.name}</h3>
      <p className="lede">{x.tagline}</p>
      <div className="actions">
        <Link className="btn" href={serviceHref(x)}>See how it works</Link>
        <Link className="btn outline" href={`/start?service=${encodeURIComponent(x.enquiry)}`}>Ask about this</Link>
      </div>
    </div>
  );
  return (
    <div className="chooser">
      <div className="needs" role="group" aria-label="Choose what you need">
        {services.map((x) => (
          <Fragment key={x.slug}>
            <button type="button" aria-pressed={x.slug === (sel ?? "")} className={x.slug === s.slug ? "cur" : ""} onClick={() => pick(x.slug)}>
              <span className="ic"><Icon name={x.icon} /></span>{x.need}<i aria-hidden="true">↓</i>
            </button>
            {sel === x.slug && <div className="answer inline">{answer(x, `a-${x.slug}`)}</div>}
          </Fragment>
        ))}
      </div>
      <div className="answer side" aria-live="polite" key={s.slug}>{answer(s, "answer")}</div>
    </div>
  );
}
