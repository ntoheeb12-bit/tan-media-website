import Link from "next/link";
import Icon from "@/components/Icon";
import { getContent } from "@/lib/content";

export const metadata = { title: "About", description: "Meet Toheeb Alade Nurudeen (TAN), founder of Tan Media: websites, sales funnels, CRM and AI automation for service businesses.", alternates: { canonical: "/about" } };

const STORY = [
  ["2023", "monitor", "I started as a web designer", "I loved making websites that looked good. I soon saw that looking good is not enough: a visitor still has to become a customer."],
  ["2024", "mail", "Email, landing pages and funnels", "I learned how timing and structure turn interest into action."],
  ["Mid 2024", "pen", "Copywriting changed how I work", "Writing words that help people decide taught me the heart of marketing."],
  ["Early 2025", "users", "Funnels, CRM and automation", "I began building the whole journey, from first enquiry to sale, and organising every lead in a CRM."],
  ["Mid 2025", "bot", "AI-powered automation", "I added systems that help with lead follow-up, bookings and customer messages."],
  ["Today", "workflow", "One connected approach", "I bring design, copy, funnels, CRM and AI automation together, while studying Computer Science at MAPOLY."],
];
const ROLES = [["users", "CRM Specialist", "Keeps every contact organised"], ["filter", "Funnel Builder", "Guides visitors to take action"], ["workflow", "Automation Engineer", "Removes repeat work"], ["plug", "AI Integrator", "Adds AI where it helps"], ["compass", "Systems Designer", "Makes the parts work together"]];
const LOOK = [["inbox", "How do leads come in?"], ["search", "Where do they get lost?"], ["refresh", "What gets repeated?"], ["workflow", "What simple system fixes it?"]];
const WHY = [
  ["gauge", "Focused on results", "Each system starts from a business goal that you can check."],
  ["calendar", "Clear timelines", "We agree dates before work starts and keep you updated."],
  ["wrench", "Support after delivery", "Continued guidance can be part of the project, so your system keeps running well."],
  ["pen", "Made for you", "No copy-and-paste templates. The work follows your goals and your process."],
];

export default async function About() {
  const { settings: s } = await getContent();
  const call = <Link href="/contact#book" className="btn" data-magnetic>Book a Strategy Call</Link>;
  return (
    <>
      <section className="shero grid-bg"><div className="wrap shero-grid">
        <div>
          <p className="kicker">Hey, I'm {s.founder} (TAN)</p>
          <h1>More than an automation specialist. A systems partner.</h1>
          <p className="lede">I help service businesses build a smoother path from first enquiry to paying client, with websites, funnels, CRM and automation.</p>
          <div className="actions">{call}<Link href="/portfolio" className="btn outline">View My Portfolio</Link></div>
        </div>
        <div className="about-photo brackets"><img src={s.portrait} alt={s.founder} fetchPriority="high" /></div>
      </div></section>

      <section className="sec"><div className="wrap split">
        <h2 data-reveal>Getting noticed is only half the job.</h2>
        <div className="prose" data-reveal>
          <div className="about-second brackets"><img src={s.aboutPhoto} alt={`${s.alias} working at his desk with a headset`} loading="lazy" /></div>
          <p>A website can catch the eye and still bring no business. What matters is what happens next: whether the visitor gets in touch, gets an answer and becomes a customer.</p>
          <p>That is the part I enjoy building. I founded {s.brand} to do it for businesses that want one partner for the website, the follow-up and the systems behind them.</p>
        </div>
      </div></section>

      <section className="sec soft"><div className="wrap narrow">
        <header className="shead" data-reveal><h2>From websites to automated business systems</h2></header>
        <ol className="timeline">{STORY.map(([when, icon, title, text]) => (
          <li key={when} data-reveal><span className="ic"><Icon name={icon} /></span><p className="when">{when}</p><h3>{title}</h3><p>{text}</p></li>
        ))}</ol>
      </div></section>

      <section className="sec dark"><div className="wrap">
        <blockquote className="big">“I start with the workflow, not the tool.”</blockquote>
        <p className="lede">Then I turn the gaps into simple, reliable systems using GoHighLevel, n8n, AI and similar tools, built around how your business actually works.</p>
        <ol className="look">{LOOK.map(([i, t]) => <li key={t} data-reveal><span className="ic"><Icon name={i} size={26} /></span>{t}</li>)}</ol>
      </div></section>

      <section className="sec"><div className="wrap">
        <header className="shead" data-reveal><h2>The hats I wear</h2></header>
        <ul className="roles">{ROLES.map(([i, t, d]) => <li key={t} data-reveal><span className="ic"><Icon name={i} size={26} /></span><h3>{t}</h3><p>{d}</p></li>)}</ul>
      </div></section>

      <section className="sec soft"><div className="wrap split">
        <h2 data-reveal>Why clients work with me</h2>
        <dl className="reasons">{WHY.map(([i, t, d]) => <div key={t} data-reveal><span className="ic"><Icon name={i} /></span><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
      </div></section>

      <section className="band"><div className="wrap">
        <h2>Ready to build a system that works for you?</h2>
        <p>Let's talk about your workflow, the tasks you want off your plate and how enquiries can turn into customers.</p>
        <div className="actions"><Link href="/contact#book" className="btn light">Book a Strategy Call</Link><Link href="/portfolio" className="btn ghost">View My Portfolio</Link></div>
      </div></section>
    </>
  );
}
