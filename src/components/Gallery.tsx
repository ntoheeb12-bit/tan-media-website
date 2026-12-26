"use client";
import { useState } from "react";
import ProjectCard from "./ProjectCard";
import type { Project } from "@/content/types";

export default function Gallery({ projects }: { projects: Project[] }) {
  const cats = ["All Projects", ...Array.from(new Set(projects.flatMap((p) => p.categories)))];
  const [cat, setCat] = useState(cats[0]);
  const shown = projects.filter((p) => cat === cats[0] || p.categories.includes(cat));
  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects">
        {cats.map((c) => <button key={c} aria-pressed={c === cat} onClick={() => setCat(c)}>{c}</button>)}
      </div>
      <div className="work">{shown.map((p) => <ProjectCard key={p.slug} p={p} />)}</div>
    </>
  );
}
