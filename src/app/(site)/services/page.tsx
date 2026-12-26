import Link from "next/link";
import Icon from "@/components/Icon";
import ServiceVisual from "@/components/ServiceVisual";
import ServiceCheck from "@/components/ServiceCheck";
import { Cta, Faqs, PageHead, Process } from "@/components/Sections";
import { getContent } from "@/lib/content";
import { serviceHref } from "@/lib/site";

export const metadata = { title: "Services", description: "Websites, online stores, automation, AI tools, sales funnels and CRM, digital marketing and video.", alternates: { canonical: "/services" } };

export default async function Services() {
  const { settings: s, services, faqs } = await getContent();
  return (
    <>
      <PageHead kicker="Services" title="How can we help?">Pick what sounds like you. Each service has its own page with pictures, simple steps and answers.</PageHead>
      <nav className="jump" aria-label="Jump to a service"><div className="wrap">
        {services.map((v) => <a key={v.slug} href={`#${v.slug}`}><Icon name={v.icon} size={18} />{v.short}</a>)}
      </div></nav>
      <div className="rows">
        {services.map((v) => (
          <section className="row-s" id={v.slug} key={v.slug}><div className="wrap">
            <div className="row-text" data-reveal>
              <p className="kicker">{v.need}</p>
              <h2>{v.name}</h2>
              <p className="lede">{v.tagline}</p>
              <ul className="ticks">{v.offers.slice(0, 4).map((o) => <li key={o.title}><Icon name="check" size={18} />{o.title}</li>)}</ul>
              <div className="actions">
                <Link className="btn" href={serviceHref(v)}>Learn more<span className="sr"> about {v.name}</span></Link>
                <Link className="btn outline" href={`/start?service=${encodeURIComponent(v.enquiry)}`}>Ask about this</Link>
              </div>
            </div>
            <div data-reveal><ServiceVisual kind={v.visual} image={v.image} /></div>
          </div></section>
        ))}
      </div>
      <section className="sec dark" id="check"><div className="wrap split">
        <div><h2>Not sure? Check your business</h2><p className="lede">Pick an area, answer five questions and see where the gaps are.</p></div>
        <ServiceCheck whatsapp={s.whatsapp} items={services.map((v) => ({ key: v.slug, name: v.short, enquiry: v.enquiry, check: v.check }))} />
      </div></section>
      <section className="sec soft"><div className="wrap"><header className="shead"><h2>How it works</h2></header><Process /></div></section>
      <section className="sec"><div className="wrap split"><h2>Common questions</h2><Faqs faqs={faqs} /></div></section>
      <Cta s={s} title="Not sure which one you need?" />
    </>
  );
}
