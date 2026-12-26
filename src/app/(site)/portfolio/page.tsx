import Gallery from "@/components/Gallery";
import Shots from "@/components/Shots";
import Videos from "@/components/Videos";
import LiveSites from "@/components/LiveSites";
import { Cta, PageHead } from "@/components/Sections";
import { getContent } from "@/lib/content";

export const metadata = { title: "Portfolio", description: "Funnel, CRM and AI automation systems built by Tan Media.", alternates: { canonical: "/portfolio" } };

export default async function Portfolio() {
  const { settings: s, projects, works, videos, liveSites } = await getContent();
  return (
    <>
      <PageHead kicker="Portfolio" title="Our work.">Websites, funnels, emails, workflows and video. Tap any screen to see it in full.</PageHead>
      <section className="sec"><div className="wrap"><Shots works={works} mode="grid" filters /></div></section>
      <section className="sec soft"><div className="wrap"><header className="shead"><h2>Live pages you can open</h2></header><LiveSites sites={liveSites} /></div></section>
      <section className="sec"><div className="wrap"><header className="shead"><h2>Video</h2></header><Videos videos={videos} /></div></section>
      <section className="sec soft"><div className="wrap"><header className="shead"><h2>Case studies</h2><p className="lede">How four of our systems fit together.</p></header><Gallery projects={projects} /></div></section>
      <Cta s={s} title="Need a system like one of these?" />
    </>
  );
}
