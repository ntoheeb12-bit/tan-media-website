import Link from "next/link";
import Chooser from "@/components/Chooser";
import Connect from "@/components/Connect";
import HeroLive from "@/components/HeroLive";
import Shots from "@/components/Shots";
import ToolBelt from "@/components/ToolBelt";
import ServiceCheck from "@/components/ServiceCheck";
import Quotes from "@/components/Quotes";
import { Cta, Faqs, Process } from "@/components/Sections";
import { getContent } from "@/lib/content";
import { waLink } from "@/lib/site";

export const metadata = { alternates: { canonical: "/" } };

export default async function Home() {
  const { settings: s, services, reviews, faqs, works } = await getContent();
  const featured = ["next-level","tish","alexidom","shelaunch","renova","tra","lee-mariano","darius","lead-scoring","paul-mccann","wedding","ashante"].map((id) => works.find((w) => w.id === id)).filter((w) => !!w);
  const [head, tail] = s.heroHeadline.split(/(?= that turns)/);
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="pill"><i />{s.brand} · Taking new projects</p>
            <h1>{head}{tail && <em>{tail}</em>}</h1>
            <p className="lede">{s.heroText}</p>
            <div className="actions">
              <Link href="/start" className="btn accent" data-magnetic>Start a Project</Link>
              <a className="btn ghost" href="#check">Check my business free</a>
            </div>
            <ul className="hero-points">{["Plain language", "Agreed scope before we build", "Support after launch"].map((x) => <li key={x}>✓ {x}</li>)}</ul>
          </div>
          <HeroLive />
        </div>
        <Shots works={featured.length ? featured : works.slice(0, 12)} />
        <p className="wrap hero-cap">Screens from our work. Tap one to see it in full. <Link href="/portfolio">See everything →</Link></p>
      </section>

      <section className="who"><div className="wrap"><span>We work with</span><ul>{["Coaches", "Consultants", "Agencies", "Service businesses", "Local professionals", "Product and e-commerce brands", "Established companies"].map((t) => <li key={t}>{t}</li>)}</ul></div></section>

      <section className="sec soft" id="help"><div className="wrap">
        <header className="shead" data-reveal><h2>What do you need help with?</h2><p className="lede">Choose the sentence that sounds most like you.</p></header>
        <Chooser services={services} />
        <p className="all"><Link href="/services" className="more">See all services →</Link></p>
      </div></section>

      <section className="sec"><div className="wrap split">
        <div data-reveal><h2>Lose less time and fewer customers.</h2><p className="lede">Many businesses have the pieces, but they do not work together. We look at how your business runs before we pick any tool.</p></div>
        <Connect />
      </div></section>

      <section className="sec dark" id="check"><div className="wrap split">
        <div data-reveal><h2>Free quick check</h2><p className="lede">Answer five simple questions and see your result straight away. No email needed, nothing is saved.</p></div>
        <ServiceCheck whatsapp={s.whatsapp} items={services.map((v) => ({ key: v.slug, name: v.short, enquiry: v.enquiry, check: v.check }))} />
      </div></section>

      <section className="sec soft"><div className="wrap split">
        <h2 data-reveal>Why Tan Media</h2>
        <dl className="why">
          {[["Business first", "We ask what the work must achieve before choosing software."], ["Built for you", "Your offer and process shape the solution."], ["Connected", "Website, CRM, payments and follow-up are planned together."], ["Creative and practical", "Good design and content, on technology you can maintain."], ["Room to grow", "Foundations that accept new services and tools."], ["Clear communication", "Plain language, agreed scope and visible progress."]].map(([t, d]) => (
            <div key={t} data-reveal><dt>{t}</dt><dd>{d}</dd></div>))}
        </dl>
      </div></section>

      <section className="sec"><div className="wrap"><header className="shead" data-reveal><h2>How it works</h2></header><Process /></div></section>

      <section className="sec soft"><div className="wrap founder">
        <div className="portrait brackets" data-reveal><img src={s.portrait} alt={`${s.founder}, founder of ${s.brand}`} loading="lazy" /></div>
        <div data-reveal>
          <p className="kicker">Founder</p><h2>{s.founder}</h2>
          <p className="lede">Also known as {s.alias}, {s.title}.</p>
          <p>Toheeb started as a web designer, moved into marketing, funnels, CRM and automation, and now brings them together with AI to build practical business systems.</p>
          <Link href="/about" className="more">About Tan Media →</Link>
        </div>
      </div></section>

      <section className="tech"><div className="wrap"><h2>Our toolkit</h2><p>You do not need to know these. We do.</p></div><ToolBelt tools={s.technologies} /></section>

      <section className="sec"><div className="wrap"><header className="shead row"><h2>Client feedback</h2><Link href="/reviews" className="more">All reviews →</Link></header><Quotes reviews={reviews} /></div></section>

      <section className="sec soft"><div className="wrap split"><h2>Questions before you start</h2><Faqs faqs={faqs} /></div></section>
      <Cta s={s} />
    </>
  );
}
