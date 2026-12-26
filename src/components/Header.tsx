"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Logo from "./Logo";
import Icon from "./Icon";
import { NAV, waLink } from "@/lib/site";

export type MenuItem = { href: string; label: string; text: string; icon: string };

export default function Header({ whatsapp, services }: { whatsapp: string; services: MenuItem[] }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const [solid, setSolid] = useState(false);
  const drop = useRef<HTMLDivElement>(null);
  const close = () => { setOpen(false); setMenu(false); };
  useEffect(close, [path]);
  useEffect(() => {
    const on = () => {
      setSolid(window.scrollY > 12);
      const max = document.documentElement.scrollHeight - innerHeight;
      document.documentElement.style.setProperty("--progress", String(max > 0 ? scrollY / max : 0));
    };
    on(); addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, [path]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && close();
    const out = (e: PointerEvent) => { if (innerWidth > 1100 && !drop.current?.contains(e.target as Node)) setMenu(false); };
    addEventListener("keydown", esc); addEventListener("pointerdown", out);
    return () => { removeEventListener("keydown", esc); removeEventListener("pointerdown", out); document.body.style.overflow = ""; };
  }, [open]);
  const active = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));
  const hover = (v: boolean) => (e: React.PointerEvent) => { if (e.pointerType === "mouse" && innerWidth > 1100) setMenu(v); };
  return (
    <header className={`hdr ${solid || open || menu ? "solid" : ""}`}>
      <div className="progress" aria-hidden="true" />
      <div className="wrap hdr-in">
        <Link href="/" aria-label="Tan Media home"><Logo /></Link>
        <nav id="nav" className={open ? "open" : ""} aria-label="Main">
          {NAV.map(([label, href]) => href !== "/services" ? (
            <Link key={href} href={href} onClick={close} aria-current={active(href) ? "page" : undefined}>{label}</Link>
          ) : (
            <div className="drop" key={href} ref={drop} onPointerEnter={hover(true)} onPointerLeave={hover(false)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget) && innerWidth > 1100) setMenu(false); }}>
              <div className="drop-top">
                <Link href={href} onClick={close} aria-current={active(href) ? "page" : undefined}>{label}</Link>
                <button type="button" aria-expanded={menu} aria-controls="services-menu" onClick={() => setMenu(!menu)}><span className="sr">Show all services</span><i /></button>
              </div>
              <div id="services-menu" className="drop-panel" hidden={!menu}>
                <ul>{services.map((s) => (
                  <li key={s.href}><Link href={s.href} onClick={close}><span className="ic"><Icon name={s.icon} size={20} /></span><span><strong>{s.label}</strong><small>{s.text}</small></span></Link></li>
                ))}</ul>
                <Link href="/#help" className="drop-help" onClick={close}>Not sure which one? Help me choose <Icon name="arrow" size={16} /></Link>
              </div>
            </div>
          ))}
          <a href={waLink(whatsapp)} target="_blank" rel="noopener noreferrer" className="nav-wa">WhatsApp Me</a>
          <Link href="/start" className="btn nav-start" onClick={close}>Start a Project</Link>
        </nav>
        <button className="burger" aria-expanded={open} aria-controls="nav" onClick={() => { setOpen(!open); setMenu(false); }}>
          <span className="sr">Menu</span><i /><i />
        </button>
      </div>
    </header>
  );
}
