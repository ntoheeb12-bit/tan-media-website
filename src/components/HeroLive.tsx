"use client";
import { useEffect, useState } from "react";
import Icon from "./Icon";

const DEMOS = [
  { tab: "Enquiry", steps: [["inbox", "New enquiry from your website"], ["users", "Saved to your customer list"], ["send", "Reply sent automatically"], ["calendar", "Call booked in your calendar"]] },
  { tab: "Online sale", steps: [["bag", "Order placed in your store"], ["wallet", "Payment confirmed"], ["mail", "Thank-you email sent"], ["message", "Review request scheduled"]] },
  { tab: "Video", steps: [["pen", "Your idea becomes a script"], ["monitor", "Storyboard for approval"], ["video", "Scenes animated"], ["check", "Finished video delivered"]] },
];
/** An illustration of a connected system running. Labelled as an example. */
export default function HeroLive() {
  const [d, setD] = useState(0);
  const [n, setN] = useState(4);
  const [auto, setAuto] = useState(true);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setN(1);
    const t = setInterval(() => setN((x) => x + 1), 1100);
    return () => clearInterval(t);
  }, []);
  useEffect(() => { if (n > 6) { setN(1); if (auto) setD((x) => (x + 1) % DEMOS.length); } }, [n, auto]);
  return (
    <div className="live brackets">
      <div className="live-top"><span><i />Example system</span>
        <div role="group" aria-label="Choose an example">{DEMOS.map((x, i) => <button key={x.tab} type="button" aria-pressed={i === d} onClick={() => { setD(i); setN(1); setAuto(false); }}>{x.tab}</button>)}</div>
      </div>
      <ol>{DEMOS[d].steps.map(([icon, t], i) => (
        <li key={t} className={i < n ? "done" : ""}><span className="ic"><Icon name={icon} /></span>{t}<em aria-hidden="true"><Icon name="check" size={16} /></em></li>
      ))}</ol>
    </div>
  );
}
