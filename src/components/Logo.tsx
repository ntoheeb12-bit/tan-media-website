import { MARK_PATH, MARK_VIEWBOX } from "@/lib/mark";
export function Mark({ className }: { className?: string }) {
  return (<svg viewBox={MARK_VIEWBOX} className={className} aria-hidden="true"><path d={MARK_PATH} fill="currentColor" fillRule="evenodd" /></svg>);
}
export default function Logo() {
  return (<span className="logo"><Mark className="logo-mark" /><span>TAN MEDIA</span></span>);
}
