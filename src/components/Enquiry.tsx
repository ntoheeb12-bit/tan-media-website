"use client";
import { useEffect, useRef, useState } from "react";
import { waLink } from "@/lib/site";

const BUDGETS = ["Under $500", "$500–$1,500", "$1,500–$5,000", "Over $5,000", "Not sure yet"];
const CHOICES = [
  { key: "service", q: "What do you need help with?", opts: ["A website", "Online store", "Automating routine work", "AI help inside my business", "Sales funnel and customer list (CRM)", "Digital marketing", "Video production", "Email and SMS marketing", "SEO and AI search", "Website care and management", "Copywriting", "More than one of these", "I am not sure yet"] },
  { key: "business", q: "What is your business type?", opts: ["Coaching", "Consulting", "Agency", "Service business", "Local professional", "Product business", "E-commerce brand", "Established company", "Other"] },
  { key: "goal", q: "What do you want to achieve?", opts: ["Generate more leads", "Increase sales", "Launch a website", "Launch an online store", "Automate repetitive work", "Improve customer experience", "Create promotional content", "Improve business operations", "Build a custom AI solution"] },
  { key: "status", q: "What is your project status?", opts: ["Starting from scratch", "Improving an existing project", "Redesigning an existing system", "Adding new functionality", "Not sure yet"] },
  { key: "timeline", q: "When do you need it?", opts: ["As soon as possible", "Within two weeks", "Within one month", "Within one to three months", "Flexible"] },
  { key: "budget", q: "What is your budget? (optional)", opts: BUDGETS, optional: true },
] as const;
const FIELDS = [
  ["name", "Your name", "text", true], ["company", "Business name", "text", true], ["email", "Email", "email", true],
  ["phone", "WhatsApp number (optional)", "tel", false], ["website", "Website URL (optional)", "text", false],
] as const;
const LABELS: Record<string, string> = { service: "Need", business: "Business type", goal: "Goal", status: "Project status", timeline: "Timeline", budget: "Budget", name: "Name", company: "Business", email: "Email", phone: "WhatsApp", website: "Website", details: "Details" };
const CONTACT = CHOICES.length, SUMMARY = CONTACT + 1;

export default function Enquiry({ whatsapp }: { whatsapp: string }) {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [editing, setEditing] = useState(false);
  const [trap, setTrap] = useState("");
  const [ready, setReady] = useState(false);
  const head = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  useEffect(() => {
    let saved: Record<string, string> = {};
    try { saved = JSON.parse(sessionStorage.getItem("enquiry") || "{}"); } catch {}
    const service = new URLSearchParams(location.search).get("service");
    if (service && (CHOICES[0].opts as readonly string[]).includes(service)) { saved.service = service; setStep(1); }
    setData(saved); setReady(true);
  }, []);
  useEffect(() => { if (ready) try { sessionStorage.setItem("enquiry", JSON.stringify(data)); } catch {} }, [data, ready]);
  useEffect(() => { if (moved.current) head.current?.focus(); }, [step, state]);

  const set = (k: string, v: string) => { setData((d) => ({ ...d, [k]: v })); setErrors((e) => ({ ...e, [k]: "" })); };
  const go = (n: number) => { moved.current = true; setErrors({}); setStep(n); };
  const validate = () => {
    const e: Record<string, string> = {};
    if (step < CONTACT) {
      const c = CHOICES[step];
      if (!("optional" in c) && !data[c.key]) e[c.key] = "Choose one option to continue.";
    } else if (step === CONTACT) {
      FIELDS.forEach(([k, label, , req]) => { if (req && !data[k]?.trim()) e[k] = `Enter ${label.toLowerCase()}.`; });
      if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) e.email = "Enter a valid email address.";
    }
    setErrors(e);
    return !Object.keys(e).length;
  };
  const next = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (step === SUMMARY) return void send();
    if (!validate()) return;
    go(editing ? SUMMARY : step + 1); setEditing(false);
  };
  const message = () => "Hello Tan Media, here is my project brief:\n\n" + Object.keys(LABELS).filter((k) => data[k]?.trim()).map((k) => `${LABELS[k]}: ${data[k].trim()}`).join("\n");

  async function send() {
    if (state === "sending") return;
    setState("sending"); moved.current = true;
    let saved = false;
    // 1. Netlify Forms keeps a copy and can email you.
    try {
      const r = await fetch("/__forms.html", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ "form-name": "enquiry", "bot-field": trap, ...data }).toString() });
      saved = r.ok;
    } catch {}
    // 2. GoHighLevel, once GHL_WEBHOOK_URL is set on the server.
    try {
      const r = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, "bot-field": trap }) });
      if (r.ok && (await r.json()).forwarded === true) saved = true;
    } catch {}
    setState(saved ? "sent" : "failed");
    if (saved) try { sessionStorage.removeItem("enquiry"); } catch {}
  }

  if (state === "sent") return (
    <div className="enq brackets" role="status"><h2 ref={head} tabIndex={-1}>Your enquiry has been received.</h2><p>Thank you. We will reply to {data.email}.</p>
      <a className="btn" href={waLink(whatsapp, message())} target="_blank" rel="noopener noreferrer">Also send it on WhatsApp</a></div>
  );
  const choice = step < CONTACT ? CHOICES[step] : null;
  return (
    <form className="enq brackets" onSubmit={next} noValidate>
      <p className="steps">Step {step + 1} of {SUMMARY + 1}</p>
      <progress value={step + 1} max={SUMMARY + 1} aria-label="Progress" />
      <h2 ref={head} tabIndex={-1} id="q">{choice ? choice.q : step === CONTACT ? "How can we reach you?" : "Check your brief"}</h2>
      {choice && (
        <fieldset aria-labelledby="q"><div className="opts">
          {choice.opts.map((o) => (<label key={o} className={data[choice.key] === o ? "on" : ""}><input type="radio" name={choice.key} value={o} checked={data[choice.key] === o} onChange={() => set(choice.key, o)} />{o}</label>))}
        </div>
          {errors[choice.key] && <p className="err" role="alert">{errors[choice.key]}</p>}
          {"optional" in choice && data.budget && <button type="button" className="link" onClick={() => set("budget", "")}>Clear selection</button>}
        </fieldset>
      )}
      {step === CONTACT && (
        <div className="fields">
          {FIELDS.map(([k, label, type, req]) => (
            <label key={k}>{label}
              <input type={type} value={data[k] || ""} required={req} maxLength={200} aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `${k}-e` : undefined} onChange={(e) => set(k, e.target.value)} autoComplete={k === "company" ? "organization" : k === "website" ? "url" : k === "phone" ? "tel" : k} />
              {errors[k] && <span className="err" id={`${k}-e`} role="alert">{errors[k]}</span>}
            </label>
          ))}
          <label className="full">Additional project details<textarea rows={4} maxLength={3000} value={data.details || ""} onChange={(e) => set("details", e.target.value)} /></label>
          <input className="sr" tabIndex={-1} aria-hidden="true" autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} />
        </div>
      )}
      {step === SUMMARY && (
        <dl className="summary">
          {Object.keys(LABELS).map((k) => {
            const at = CHOICES.findIndex((c) => c.key === k);
            return (<div key={k}><dt>{LABELS[k]}</dt><dd>{data[k] || "Not provided"}</dd><button type="button" className="link" onClick={() => { setEditing(true); go(at >= 0 ? at : CONTACT); }} aria-label={`Edit ${LABELS[k]}`}>Edit</button></div>);
          })}
        </dl>
      )}
      {state === "failed" && <p className="err" role="alert">We could not send your enquiry from this page. Your answers are still here. Please send them on WhatsApp.</p>}
      <div className="actions">
        {step > 0 && <button type="button" className="btn outline" onClick={() => { setState("idle"); setEditing(false); go(step - 1); }}>Back</button>}
        <button type="submit" className="btn" disabled={state === "sending"}>{step === SUMMARY ? (state === "sending" ? "Sending…" : "Send enquiry") : "Next"}</button>
        {step === SUMMARY && <a className="btn outline" href={waLink(whatsapp, message())} target="_blank" rel="noopener noreferrer">Send on WhatsApp</a>}
      </div>
      {step === SUMMARY && <p className="small">By sending, you agree to our <a href="/privacy">Privacy Policy</a>.</p>}
    </form>
  );
}
