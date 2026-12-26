import Link from "next/link";
import { notFound } from "next/navigation";
import { Cta } from "@/components/Sections";
import { getContent } from "@/lib/content";

type P = { params: Promise<{ slug: string }> };
export async function generateStaticParams() { return (await getContent()).projects.map((p) => ({ slug: p.slug })); }
export async function generateMetadata({ params }: P) {
  const { slug } = await params;
  const p = (await getContent()).projects.find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.summary.slice(0, 155), alternates: { canonical: `/portfolio/${slug}` } } : {};
}
export default async function CaseStudy({ params }: P) {
  const { slug } = await params;
  const { settings: s, projects } = await getContent();
  const i = projects.findIndex((x) => x.slug === slug);
  const p = projects[i];
  if (!p) notFound();
  const next = projects[(i + 1) % projects.length];
  const block = (title: string, body?: string) => body ? <section className="cs"><h2>{title}</h2><p>{body}</p></section> : null;
  return (
    <>
      <section className="phead grid-bg"><div className="wrap">
        <Link href="/portfolio" className="more">← Portfolio</Link>
        <p className="kicker">{p.label}</p><h1>{p.title}</h1><p className="lede">{p.summary}</p>
        <p className="tags">{p.tech.map((t) => <span key={t}>{t}</span>)}</p>
      </div></section>
      <div className="wrap csbody">
        {p.image && <figure className="csimg brackets"><img src={p.image} alt={`Screenshot of the ${p.title}`} /></figure>}
        {block("Business challenge", p.challenge)}
        {block("Solution", p.solution)}
        {p.flow.length > 0 && <section className="cs"><h2>System architecture</h2><ol className="arch">{p.flow.map((f) => <li key={f}>{f}</li>)}</ol></section>}
        {block("Implementation", p.implementation)}
        {p.features.length > 0 && <section className="cs"><h2>Key features</h2><ul className="feat">{p.features.map((f) => <li key={f}>{f}</li>)}</ul></section>}
        {p.gallery.length > 0 && <section className="cs"><h2>Screenshots</h2><div className="shots">{p.gallery.map((g, n) => <img key={g} src={g} alt={`${p.title}, screenshot ${n + 1}`} loading="lazy" />)}</div></section>}
        {block("Results", p.results)}
        {next && next.slug !== p.slug && <Link className="nextp" href={`/portfolio/${next.slug}`} data-view><span>Next project</span><strong>{next.title} →</strong></Link>}
      </div>
      <Cta s={s} title="Want something like this?" />
    </>
  );
}
