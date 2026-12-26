"use client";
import Link from "next/link";
import { useState } from "react";
import Icon from "./Icon";
import { waLink } from "@/lib/site";

type Item = { key: string; name: string; enquiry: string; check: { question: string; fix: string }[] };
const ANSWERS = ["Yes", "No", "Not sure"];

/** A five-question self check. Rule based: it counts answers and lists the gaps. Nothing is stored. */
export default function ServiceCheck({ items, whatsapp }: { items: Item[]; whatsapp: string }) {
  const [key, setKey] = useState(items[0]?.key);
  const [a, setA] = useState<Record<number, string>>({});
  const item = items.find((i) => i.key === key) ?? items[0];
  if (!item?.check?.length) return null;
  const done = item.check.every((_, i) => a[i]);
  const gaps = item.check.filter((_, i) => a[i] && a[i] !== "Yes");
  const ok = item.check.length - gaps.length;
  const verdict = gaps.length >= 3 ? ["This is worth fixing now.", "You are a good fit for this service."] : gaps.length ? ["A few gaps to close.", "A short project could sort these out."] : ["You have the basics in place.", "If you want to grow further, tell us your next goal."];
  const text = `Hello Tan Media, I took the ${item.name} check and scored ${ok}/${item.check.length}.\nThings to improve:\n${gaps.map((g) => "- " + g.fix).join("\n") || "- Nothing major"}`;
  return (
    <div className="check brackets">
      {items.length > 1 && (
        <label className="pick">What do you want to check?
          <select value={item.key} onChange={(e) => { setKey(e.target.value); setA({}); }}>{items.map((i) => <option key={i.key} value={i.key}>{i.name}</option>)}</select>
        </label>
      )}
      <ol>{item.check.map((c, i) => (
        <li key={item.key + i}><fieldset><legend>{c.question}</legend>
          {ANSWERS.map((v) => <label key={v} className={a[i] === v ? "on" : ""}><input type="radio" name={`${item.key}-${i}`} checked={a[i] === v} onChange={() => setA({ ...a, [i]: v })} />{v}</label>)}
        </fieldset></li>
      ))}</ol>
      <div className="result" role="status">
        {!done ? <p>{Object.keys(a).length} of {item.check.length} answered. Your result appears here.</p> : (
          <>
            <p className="score"><strong>{ok}/{item.check.length}</strong><span><b>{verdict[0]}</b>{verdict[1]}</span></p>
            <progress value={ok} max={item.check.length} aria-label="Score" />
            {gaps.length > 0 && <ul>{gaps.map((g) => <li key={g.fix}><Icon name="arrow" size={16} />{g.fix}</li>)}</ul>}
            <div className="actions">
              <a className="btn" href={waLink(whatsapp, text)} target="_blank" rel="noopener noreferrer">Send my result on WhatsApp</a>
              <Link className="btn outline" href={`/start?service=${encodeURIComponent(item.enquiry)}`}>Tell us about your project</Link>
              <button type="button" className="link" onClick={() => setA({})}>Start again</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
