import Link from "next/link";
import Logo from "./Logo";
import { NAV, waLink } from "@/lib/site";
import type { Settings } from "@/content/types";

export default function Footer({ s }: { s: Settings }) {
  const ext = { target: "_blank", rel: "noopener noreferrer" };
  return (
    <footer className="ftr">
      <div className="wrap ftr-grid">
        <div><Logo /><p>{s.footerText}</p></div>
        <nav aria-label="Footer">{NAV.slice(1).map(([l, h]) => <Link key={h} href={h}>{l}</Link>)}<Link href="/start">Start a Project</Link></nav>
        <div className="ftr-links">
          <a href={`mailto:${s.email}`}>{s.email}</a>
          <a href={waLink(s.whatsapp)} {...ext}>WhatsApp</a>
          <a href={s.linkedin} {...ext}>LinkedIn</a>
          <a href={s.upwork} {...ext}>Upwork</a>
          <a href={s.instagram} {...ext}>Instagram</a>
          <a href={s.x} {...ext}>X</a>
        </div>
      </div>
      <div className="wrap ftr-sign"><strong>{s.alias.toUpperCase()}</strong><span>{s.title}.</span></div>
      <div className="wrap ftr-base">
        <span>© {new Date().getFullYear()} {s.brand}</span>
        <span><Link href="/privacy">Privacy Policy</Link> <Link href="/terms">Terms</Link></span>
      </div>
    </footer>
  );
}
