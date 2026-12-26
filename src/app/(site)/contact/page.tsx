import Link from "next/link";
import Script from "next/script";
import { PageHead } from "@/components/Sections";
import Icon from "@/components/Icon";
import { getContent } from "@/lib/content";
import { waLink } from "@/lib/site";

export const metadata = { title: "Contact", description: "Talk to Tan Media about websites, AI automation, Shopify stores, AI video and other digital solutions.", alternates: { canonical: "/contact" } };

export default async function Contact() {
  const { settings: s } = await getContent();
  return (
    <>
      <PageHead kicker="Contact" title="Let's talk about your project.">Websites, AI automation, Shopify stores, AI video and connected business systems.</PageHead>
      <section className="sec"><div className="wrap contact">
        <Link href="/start" className="way primary"><Icon name="compass" size={32} /><h2>Project enquiry</h2><p>A few short questions so we understand what you need.</p><span>Start a Project →</span></Link>
        <a className="way" href={waLink(s.whatsapp)} target="_blank" rel="noopener noreferrer"><Icon name="message" size={32} /><h2>WhatsApp</h2><p>Message us directly.</p><span>WhatsApp Me →</span></a>
        <a className="way" href={`mailto:${s.email}`}><Icon name="mail" size={32} /><h2>Email</h2><p>{s.email}</p><span>Write to us →</span></a>
      </div></section>
      <section className="sec soft" id="book"><div className="wrap">
        <header className="shead"><h2>Book a strategy call</h2><p className="lede">Pick a time that works. <a href={s.calendarUrl} target="_blank" rel="noopener noreferrer">Open the calendar in a new tab</a> if it does not load.</p></header>
        <iframe className="embed cal" src={s.calendarUrl} title="Book a strategy call" loading="lazy" />
      </div></section>
      <section className="sec"><div className="wrap split">
        <div><h2>Send a message</h2><p>Prefer a short form? Use this one. <a href={s.formUrl} target="_blank" rel="noopener noreferrer">Open it in a new tab</a> if it does not load.</p></div>
        <div><iframe className="embed" src={s.formUrl} id="inline-nySIMYijienfRCsrLuDa" data-layout="{'id':'INLINE'}" data-form-id="nySIMYijienfRCsrLuDa" data-height="539" data-form-name="TAN Media Form" title="Tan Media contact form" loading="lazy" />
          <Script src="https://link.msgsndr.com/js/form_embed.js" strategy="lazyOnload" /></div>
      </div></section>
    </>
  );
}
