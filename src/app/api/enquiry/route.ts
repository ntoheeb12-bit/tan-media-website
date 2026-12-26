import { NextResponse } from "next/server";

const KEYS = ["service", "business", "goal", "status", "timeline", "budget", "name", "company", "email", "phone", "website", "details"];

/** Forwards an enquiry to GoHighLevel. Reports forwarded:true only if GHL accepts it. */
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object" || body["bot-field"]) return NextResponse.json({ forwarded: false }, { status: 400 });
  const data = Object.fromEntries(KEYS.map((k) => [k, String(body[k] ?? "").trim().slice(0, k === "details" ? 3000 : 200)]));
  const missing = ["service", "business", "goal", "status", "timeline", "name", "company", "email"].filter((k) => !data[k]);
  if (missing.length || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return NextResponse.json({ forwarded: false, error: "invalid" }, { status: 422 });
  const url = process.env.GHL_WEBHOOK_URL;
  if (!url) return NextResponse.json({ forwarded: false });
  try {
    const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, source: "Tan Media website" }), signal: AbortSignal.timeout(8000) });
    return NextResponse.json({ forwarded: r.ok }, { status: r.ok ? 200 : 502 });
  } catch {
    return NextResponse.json({ forwarded: false }, { status: 502 });
  }
}
