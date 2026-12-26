import Link from "next/link";
import type { Project } from "@/content/types";

export default function ProjectCard({ p }: { p: Project }) {
  return (
    <article className={`card ${p.featured ? "featured" : ""}`}>
      <Link href={`/portfolio/${p.slug}`} data-view>
        <div className="shot brackets">{p.image ? <img src={p.image} alt={`Screenshot of the ${p.title}`} loading="lazy" /> : <span className="ph">Placeholder image</span>}</div>
        <div className="meta">
          <p className="kicker">{p.label}</p>
          <h3>{p.title}</h3>
          <p>{p.summary}</p>
          <p className="tags">{p.tech.map((t) => <span key={t}>{t}</span>)}</p>
          <span className="more">View case study →</span>
        </div>
      </Link>
    </article>
  );
}
