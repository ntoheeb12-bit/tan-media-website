import { revalidatePath, revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { parseBody } from "next-sanity/webhook";

export async function POST(req: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) return NextResponse.json({ message: "Not configured" }, { status: 501 });
  const { isValidSignature } = await parseBody(req, secret, true);
  if (!isValidSignature) return NextResponse.json({ message: "Bad signature" }, { status: 401 });
  revalidateTag("content", { expire: 0 });
  revalidatePath("/", "layout");
  return NextResponse.json({ revalidated: true });
}
