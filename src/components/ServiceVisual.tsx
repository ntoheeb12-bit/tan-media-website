import type { Visual } from "@/content/types";
import Icon from "./Icon";

/** Illustrations only: no metrics or client data. A service "image" replaces them. */
export default function ServiceVisual({ kind, image }: { kind: Visual; image?: string }) {
  if (image) return <div className="vis vis-img brackets"><img src={image} alt="" loading="lazy" /></div>;
  const flow = (items: [string, string][]) => (
    <ol className="flow">{items.map(([i, t], n) => <li key={t} style={{ ["--n" as string]: n }}><span><Icon name={i} size={20} /></span>{t}</li>)}</ol>
  );
  return (
    <div className={`vis vis-${kind} brackets`} aria-hidden="true">
      {kind === "website" && (<div className="browser"><div className="bar"><i /><i /><i /><em>yourbusiness.com</em></div>
        <div className="site"><div className="site-nav"><s /><s /><s /><s /></div><div className="site-hero"><div><b /><b className="s" /><u>Book a call</u></div><span><Icon name="monitor" size={44} /></span></div><div className="site-cols">{["users", "calendar", "message"].map((i) => <div key={i}><Icon name={i} size={18} /><s /></div>)}</div></div></div>)}
      {kind === "automation" && flow([["inbox", "A form is filled in"], ["users", "Saved to your customer list"], ["mail", "A welcome email is sent"], ["calendar", "A call is booked"]])}
      {kind === "assistant" && (<div className="chat"><p><small>New enquiry</small>“I need help following up with my leads.”</p><p className="me"><small><Icon name="bot" size={14} /> AI step</small>Topic: follow-up. Looks ready to talk. Reply drafted.</p><p className="human"><Icon name="check" size={16} /> You check it and press send</p></div>)}
      {kind === "pipeline" && (<div className="pipe">{["New lead", "Interested", "Call booked", "Customer"].map((t, i) => <div key={t}><small>{t}</small>{Array.from({ length: 4 - i }, (_, n) => <b key={n}><i /><s /></b>)}</div>)}</div>)}
      {kind === "store" && (<div className="browser"><div className="bar"><i /><i /><i /><em>yourstore.com</em></div><div className="shop">{["tag", "bag", "sparkles"].map((i) => <div key={i}><span><Icon name={i} size={30} /></span><b /><u>Add to cart</u></div>)}</div></div>)}
      {kind === "journey" && flow([["megaphone", "Someone sees your post"], ["pointer", "They visit your page"], ["message", "They send an enquiry"], ["send", "Follow-up goes out"]])}
      {kind === "video" && (<div className="story">{["Catch attention", "Show the problem", "Show your product", "Say what to do next"].map((t, i) => <div key={t}><span><Icon name={["video", "message", "bag", "pointer"][i]} size={28} /></span><small>{i + 1}. {t}</small></div>)}</div>)}
      {kind === "search" && (<div className="serp"><p className="q"><Icon name="search" size={18} />best service near me</p>
        <p className="ai"><small><Icon name="sparkles" size={14} /> AI answer</small>“Your business offers this service in the area…”</p>
        {[0, 1].map((n) => <p key={n} className={n === 0 ? "you" : ""}><b>{n === 0 ? "yourbusiness.com" : "another-site.com"}</b><s /><s /></p>)}</div>)}
      {kind === "care" && (<ul className="care">{["Content updated", "Contact form tested", "Backup saved", "Broken link fixed"].map((x) => <li key={x}><span><Icon name="check" size={18} /></span>{x}</li>)}</ul>)}
      {kind === "copy" && (<div className="doc"><p className="old">We provide innovative solutions for diverse needs.</p><p className="new">We fix leaking roofs, usually the same week.</p><small><Icon name="pen" size={14} /> Example rewrite for a made-up business</small></div>)}
    </div>
  );
}
