import Link from "next/link";
import { notFound } from "next/navigation";
import Icon from "@/components/Icon";
import ProjectCard from "@/components/ProjectCard";
import ServiceVisual from "@/components/ServiceVisual";
import ServiceCheck from "@/components/ServiceCheck";
import Shots from "@/components/Shots";
import Videos from "@/components/Videos";
import { Cta, Faqs } from "@/components/Sections";
import { getContent } from "@/lib/content";
import { serviceHref, waLink } from "@/lib/site";

type P = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getContent()).services.map((s) => ({ slug: s.slug }));
}
export async function generateMetadata({ params }: P) {
  const { slug } = await params;
  const v = (await getContent()).services.find((x) => x.slug === slug);
  return v ? { title: v.name, description: v.description, alternates: { canonical: `/services/${slug}` } } : {};
}

export default async function ServicePage({ params }: P) {
  const { slug } = await params;
  const { settings: s, services, projects, works, videos } = await getContent();
  const v = services.find((x) => x.slug === slug);
  if (!v) notFound();
  const related = projects.filter((p) => v.projects.includes(p.slug)).slice(0, 2);
  const shots = works.filter((w) => w.services.includes(v.slug));
  const clips = videos.filter((x) => x.services.includes(v.slug));
  const ask = `/start?service=${encodeURIComponent(v.enquiry)}`;
  return (
    <>
      <section className="shero grid-bg"><div className="wrap">
        <nav className="crumb" aria-label="Breadcrumb"><Link href="/services">Services</Link><span aria-hidden="true">/</span><span aria-current="page">{v.short}</span></nav>
        <div className="shero-grid">
          <div>
            <h1>{v.name}</h1>
            <p className="tagline">{v.tagline}</p>
            <p className="lede">{v.description}</p>
            <div className="actions">
              <Link className="btn" href={ask} data-magnetic>Ask about this</Link>
              <a className="btn outline" href={waLink(s.whatsapp, `Hello Tan Media, I'd like to ask about ${v.name}.`)} target="_blank" rel="noopener noreferrer">WhatsApp Me</a>
            </div>
          </div>
          <ServiceVisual kind={v.visual} image={v.image} />
        </div>
      </div></section>

      <section className="sec"><div className="wrap">
        <div className="quad">
          {([["The problem", "search", v.problem], ["The solution", "wrench", v.solution]] as const).map(([h, i, x]) => <article key={h} data-reveal><span className="ic"><Icon name={i} size={26} /></span><h2>{h}</h2><p>{x}</p></article>)}
          <article data-reveal><span className="ic"><Icon name="check" size={26} /></span><h2>Core deliverables</h2><ul>{v.receives.map((x) => <li key={x}><Icon name="check" size={18} />{x}</li>)}</ul></article>
          <article className="goal" data-reveal><span className="ic"><Icon name="gauge" size={26} /></span><h2>Expected outcome</h2><p>{v.outcome}</p></article>
        </div>
      </div></section>

      {clips.length > 0 && (
        <section className="sec soft"><div className="wrap"><header className="shead"><h2>Watch</h2></header><Videos videos={clips} /></div></section>
      )}
      {shots.length > 0 && (
        <section className="sec gallery"><div className="wrap"><header className="shead"><h2>Examples from our work</h2><p className="lede">Tap any screen to see it in full.</p></header></div>
          <Shots works={shots} />
        </section>
      )}

      <section className="sec"><div className="wrap split">
        <div data-reveal><h2>Is this you?</h2><p className="lede">If any of these sound familiar, this service can help.</p></div>
        <ul className="signs">{v.signs.map((t) => <li key={t} data-reveal><span className="ic"><Icon name="check" size={18} /></span>{t}</li>)}</ul>
      </div></section>

      <section className="sec soft"><div className="wrap">
        <header className="shead" data-reveal><h2>What we can do for you</h2></header>
        <ul className="offers">{v.offers.map((o) => <li key={o.title} data-reveal><span className="ic"><Icon name={o.icon} size={26} /></span><h3>{o.title}</h3><p>{o.text}</p></li>)}</ul>
      </div></section>

      <section className="sec"><div className="wrap">
        <header className="shead" data-reveal><h2>How it works</h2></header>
        <ol className="process">{v.steps.map((x) => <li key={x.title} data-reveal><h3>{x.title}</h3><p>{x.text}</p></li>)}</ol>
      </div></section>

      <section className="sec dark" id="check"><div className="wrap split">
        <div data-reveal><h2>Check yourself in one minute</h2><p className="lede">Five questions, an instant result. Nothing is saved.</p>{v.tech.length > 0 && <p className="tools">Tools we may use: {v.tech.join(", ")}.</p>}</div>
        <ServiceCheck whatsapp={s.whatsapp} items={[{ key: v.slug, name: v.short, enquiry: v.enquiry, check: v.check }]} />
      </div></section>

      {related.length > 0 && (
        <section className="sec"><div className="wrap">
          <header className="shead row"><h2>Related work</h2><Link href="/portfolio" className="more">All projects →</Link></header>
          <div className="work">{related.map((p) => <ProjectCard key={p.slug} p={{ ...p, featured: false }} />)}</div>
        </div></section>
      )}

      <section className="sec soft"><div className="wrap split"><h2>Good to know</h2><Faqs faqs={v.questions.map((q, order) => ({ ...q, order }))} /></div></section>

      <section className="sec"><div className="wrap">
        <header className="shead"><h2>Other services</h2></header>
        <ul className="others">{services.filter((x) => x.slug !== v.slug).map((x) => (
          <li key={x.slug}><Link href={serviceHref(x)}><span className="ic"><Icon name={x.icon} /></span><strong>{x.short}</strong><small>{x.need}</small></Link></li>
        ))}</ul>
      </div></section>
      <Cta s={s} title="Ready when you are." />
    </>
  );
}
