import { PageHead } from "@/components/Sections";
import { getContent } from "@/lib/content";

export const metadata = { title: "Terms and Conditions", alternates: { canonical: "/terms" } };

export default async function Terms() {
  const { settings: s } = await getContent();
  const parts: [string, string][] = [
    ["This website", "The content describes our services and past work. It is general information, not an offer that binds either side."],
    ["Enquiries and projects", "Sending an enquiry does not create a contract. Scope, price, timeline, payment, ownership and support are set out in a separate written agreement for each project."],
    ["No guaranteed results", "Business results depend on many factors. Feedback and examples do not promise a particular outcome for you."],
    ["Content and brands", "The Tan Media name, logo and site content may not be reused without permission. Other product names belong to their owners."],
    ["Third-party services", "We link to and embed services we do not control. Their own terms apply."],
    ["Contact", `Questions about these terms can be sent to ${s.email}.`],
  ];
  return (<><PageHead kicker="Legal" title="Terms and Conditions" /><section className="sec"><div className="wrap narrow prose">{parts.map(([h, p]) => <div key={h}><h2>{h}</h2><p>{p}</p></div>)}</div></section></>);
}
