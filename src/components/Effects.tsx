"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/** Scroll reveals, magnetic primary button and desktop cursor. All off for reduced motion. */
export default function Effects() {
  const path = usePathname();
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
      // only hide things that are still below the screen
      if (el.getBoundingClientRect().top > innerHeight) { el.classList.add("wait"); io.observe(el); }
    });
    return () => io.disconnect();
  }, [path]);
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let x = -100, y = -100, rx = -100, ry = -100, raf = 0;
    const tick = () => {
      rx += (x - rx) * 0.2; ry += (y - ry) * 0.2;
      if (ring.current) ring.current.style.transform = `translate(${rx}px,${ry}px)`;
      raf = Math.abs(x - rx) + Math.abs(y - ry) > 0.3 ? requestAnimationFrame(tick) : 0;
    };
    const move = (e: PointerEvent) => {
      x = e.clientX; y = e.clientY;
      document.documentElement.classList.add("has-cursor");
      if (dot.current) dot.current.style.transform = `translate(${x}px,${y}px)`;
      if (!raf) raf = requestAnimationFrame(tick);
      const t = e.target as Element;
      ring.current?.classList.toggle("view", !!t.closest("[data-view]"));
      ring.current?.classList.toggle("hover", !!t.closest("a,button,label,summary"));
      document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
        const r = el.getBoundingClientRect();
        const dx = x - (r.left + r.width / 2), dy = y - (r.top + r.height / 2);
        el.style.translate = Math.abs(dx) < r.width / 2 + 24 && Math.abs(dy) < r.height / 2 + 24 ? `${dx * 0.12}px ${dy * 0.18}px` : "";
      });
    };
    addEventListener("pointermove", move, { passive: true });
    return () => { removeEventListener("pointermove", move); cancelAnimationFrame(raf); };
  }, []);
  return (<><div ref={ring} className="cur-ring" aria-hidden="true"><span>View Project</span></div><div ref={dot} className="cur-dot" aria-hidden="true" /></>);
}
