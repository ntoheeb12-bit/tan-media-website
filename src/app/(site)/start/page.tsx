import Enquiry from "@/components/Enquiry";
import { getContent } from "@/lib/content";

export const metadata = { title: "Start a Project", description: "Tell Tan Media what you need in a few short steps.", alternates: { canonical: "/start" } };

export default async function Start() {
  const { settings: s } = await getContent();
  return (
    <section className="startp grid-bg"><div className="wrap narrow">
      <h1>Start a project</h1>
      <p className="lede">Short questions, one at a time. You can edit every answer before sending.</p>
      <Enquiry whatsapp={s.whatsapp} />
    </div></section>
  );
}
