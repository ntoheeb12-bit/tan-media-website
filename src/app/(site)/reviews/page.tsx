import { Cta, PageHead } from "@/components/Sections";
import { getContent } from "@/lib/content";

export const metadata = { title: "Reviews", description: "Client feedback on Tan Media's funnel, CRM, email and automation work.", alternates: { canonical: "/reviews" } };

export default async function Reviews() {
  const { settings: s, reviews } = await getContent();
  const up = reviews.filter((r) => r.platform), other = reviews.filter((r) => !r.platform);
  return (
    <>
      <PageHead kicker="Reviews" title="What clients have said.">Feedback on work led by our founder.</PageHead>
      {up.length > 0 && <section className="sec"><div className="wrap">
        <header className="shead row"><h2>From Upwork</h2><a className="more" href={s.upwork} target="_blank" rel="noopener noreferrer">View the Upwork profile →</a></header>
        <div className="upw">{up.map((r) => (
          <figure key={r.id} data-reveal>
            <div><h3>{r.name}</h3><span>{r.platform} · {r.period}</span></div>
            <div><blockquote>“{r.quote}”</blockquote>{r.image && <details><summary>See the screenshot</summary><img src={r.image} alt={`Upwork review for ${r.name}`} loading="lazy" /></details>}</div>
          </figure>))}
        </div>
      </div></section>}
      {other.length > 0 && <section className="sec soft"><div className="wrap">
        <header className="shead"><h2>More client feedback</h2></header>
        <div className="wall">{other.map((r) => (
          <figure key={r.id}><blockquote>“{r.quote}”</blockquote><figcaption><strong>{r.name}</strong><span>{r.company}</span>{r.badge && <em>{r.badge}</em>}</figcaption></figure>))}
        </div>
      </div></section>}
      <Cta s={s} />
    </>
  );
}
