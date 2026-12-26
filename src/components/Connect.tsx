"use client";
import { useState } from "react";
import { Mark } from "./Logo";

const PAIRS = [
  ["Old website nobody uses", "A website that brings enquiries"],
  ["Messages scattered everywhere", "Every contact in one list"],
  ["Forgetting to follow up", "Reminders sent on time"],
  ["Typing things twice", "Apps share the details"],
  ["Shoppers leaving without paying", "An easier checkout"],
  ["Posting only when you can", "A plan for your content"],
];
export default function Connect() {
  const [on, setOn] = useState(false);
  return (
    <div className={`connect ${on ? "on" : ""}`}>
      <div className="toggle" role="group" aria-label="Compare">
        <button aria-pressed={!on} onClick={() => setOn(false)}>Before</button>
        <button aria-pressed={on} onClick={() => setOn(true)}>After</button>
      </div>
      <div className="board brackets">
        <div className="hub" aria-hidden="true"><Mark /></div>
        <ul aria-live="polite">{PAIRS.map(([a, b], i) => <li key={i}>{on ? b : a}</li>)}</ul>
      </div>
      <p>{on ? "This is the aim: everything working together. We start with the problem costing you most." : "Does any of this sound familiar? Press “After” to see what we would set up."}</p>
    </div>
  );
}
