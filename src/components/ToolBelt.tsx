import logos from "@/content/logos.json";

const L = logos as Record<string, { p: string; c: string }>;
/** Brand logo where one is available, otherwise a lettered tile. */
function Tool({ name }: { name: string }) {
  const l = L[name];
  return (
    <li>
      {l ? <svg viewBox="0 0 24 24" aria-hidden="true" fill={l.c}><path d={l.p} /></svg>
        : name === "VS Code" ? <img src="/logos/vscode.svg" alt="" />
        : <b aria-hidden="true">{name === "SQL" ? "SQL" : name.split(/[ .]/).map((w) => w[0]).join("").slice(0, 2)}</b>}
      {name}
    </li>
  );
}
export default function ToolBelt({ tools }: { tools: string[] }) {
  const half = Math.ceil(tools.length / 2);
  return (
    <div className="belt">
      {[tools.slice(0, half), tools.slice(half)].map((row, i) => (
        <div className="marquee" key={i}><div className="track" style={{ animationDuration: `${38 + i * 8}s` }}>
          <ul>{row.map((t) => <Tool key={t} name={t} />)}</ul>
          <ul aria-hidden="true">{row.map((t) => <Tool key={t} name={t} />)}</ul>
        </div></div>
      ))}
    </div>
  );
}
