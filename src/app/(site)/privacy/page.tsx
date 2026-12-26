import { PageHead } from "@/components/Sections";
import { getContent } from "@/lib/content";

export const metadata = { title: "Privacy Policy", alternates: { canonical: "/privacy" } };

export default async function Privacy() {
  const { settings: s } = await getContent();
  const parts: [string, string][] = [
    ["What we collect", "When you send an enquiry or message, book a call or contact us, we receive what you provide, such as your name, business, email, phone number, website and project details. Our hosting provider may keep standard technical logs."],
    ["Why we use it", "To reply to you, prepare a proposal, deliver agreed work and keep business records. We do not sell your information."],
    ["Services that process it", "The site is hosted on Netlify, which can store enquiry form submissions. Forms, calendar and customer records may be handled by GoHighLevel. If you contact us on WhatsApp or email, those providers process your message under their own policies."],
    ["Cookies and storage", "Your enquiry answers are held in your browser's session storage until you send them or close the tab. The embedded booking calendar and contact form may set their own cookies."],
    ["How long we keep it", "For as long as needed to handle your enquiry or project and to meet legal obligations."],
    ["Your choices", `You may ask to see, correct or delete your information by emailing ${s.email}.`],
  ];
  return (<><PageHead kicker="Legal" title="Privacy Policy" /><section className="sec"><div className="wrap narrow prose">{parts.map(([h, p]) => <div key={h}><h2>{h}</h2><p>{p}</p></div>)}</div></section></>);
}
