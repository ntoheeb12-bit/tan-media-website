"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "./Icon";
import { waLink } from "@/lib/site";

export default function WhatsAppFloat({ number }: { number: string }) {
  const path = usePathname();
  if (path === "/start") return null;
  const tab = (href: string, icon: string, label: string) => <Link href={href} aria-current={(href === "/" ? path === "/" : path.startsWith(href)) ? "page" : undefined}><Icon name={icon} />{label}</Link>;
  return (
    <>
      <a className="wa-float" href={waLink(number)} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp"><Icon name="message" /><span>Chat with us</span></a>
      <nav className="tabbar" aria-label="Quick links">
        {tab("/", "compass", "Home")}{tab("/services", "workflow", "Services")}{tab("/portfolio", "monitor", "Our Work")}
        <a href={waLink(number)} target="_blank" rel="noopener noreferrer" className="wa"><Icon name="message" />WhatsApp</a>
      </nav>
    </>
  );
}
