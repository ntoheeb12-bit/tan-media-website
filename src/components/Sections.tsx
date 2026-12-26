import Link from "next/link";
import Icon from "./Icon";
import ServiceVisual from "./ServiceVisual";
import { waLink } from "@/lib/site";
import type { Faq, Settings } from "@/content/types";

export function PageHead({ kicker, title, children }: { kicker: string; title: string; children?: React.ReactNode }) {
  return (<section className="phead grid-bg"><div className="wrap"><p className="kicker">{kicker}</p><h1>{title}</h1>{children && <p className="lede">{children}</p>}</div></section>);
}
export function Cta({ s, title = "Tell us what you are trying to build." }: { s: Settings; title?: string }) {
  return (
    <section className="band"><div className="wrap">
      <h2>{title}</h2>
      <p>Answer a few short questions, or just send us a message. No technical knowledge needed.</p>
      <div className="actions"><Link href="/start" className="btn light" data-magnetic>Start a Project</Link><a className="btn ghost" href={waLink(s.whatsapp)} target="_blank" rel="noopener noreferrer">WhatsApp Me</a></div>
    </div></section>
  );
}
export function Process() {
  const steps = [
    ["message", "You tell us the problem", "In your own words. No technical terms needed."],
    ["compass", "We plan it together", "We agree what gets built, the timeline and the price first."],
    ["wrench", "We build and you check", "You see progress and ask for changes."],
    ["send", "We launch and support", "We go live, show you how it works and improve it."],
  ];
  return (<ol className="process">{steps.map(([i, t, d]) => <li key={t} data-reveal><span className="ic"><Icon name={i} /></span><h3>{t}</h3><p>{d}</p></li>)}</ol>);
}
export function Faqs({ faqs }: { faqs: Faq[] }) {
  return (<div className="faqs">{faqs.map((f) => <details key={f.question} name="faq"><summary>{f.question}</summary><p>{f.answer}</p></details>)}</div>);
}
export function Placeholders() {
  return (
    <div className="placeholders">
      {([["Business website project", "website"], ["Shopify store project", "store"]] as const).map(([t, k]) => (
        <div key={t} className="ph-slot"><ServiceVisual kind={k} /><span className="badge">Placeholder</span><h3>{t}</h3><p>Reserved for a future case study. This is not a completed project.</p></div>
      ))}
    </div>
  );
}
