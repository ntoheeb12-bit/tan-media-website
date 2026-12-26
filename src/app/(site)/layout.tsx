import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Effects from "@/components/Effects";
import { getContent } from "@/lib/content";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { serviceHref, SITE_URL } from "@/lib/site";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const { settings: s, services } = await getContent();
  const ld = [
    { "@context": "https://schema.org", "@type": "Organization", name: s.brand, url: SITE_URL, logo: `${SITE_URL}/brand/mark.svg`, email: s.email,
      founder: { "@type": "Person", name: s.founder, alternateName: s.alias }, sameAs: [s.linkedin, s.upwork, s.instagram, s.x].filter(Boolean) },
    ...services.map((v) => ({ "@context": "https://schema.org", "@type": "Service", name: v.name, description: v.description, provider: { "@type": "Organization", name: s.brand } })),
  ];
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <Effects />
      <Header whatsapp={s.whatsapp} services={services.map((v) => ({ href: serviceHref(v), label: v.short || v.name, text: v.need, icon: v.icon }))} />
      <main id="main">{children}</main>
      <Footer s={s} />
      <WhatsAppFloat number={s.whatsapp} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
    </>
  );
}
