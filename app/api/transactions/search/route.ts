import { NextRequest, NextResponse } from "next/server";
import { yayaFetch } from "@/lib/yaya";

function checkOrigin(req: NextRequest) {
  const allowed = process.env.ALLOWED_ORIGIN;
  if (!allowed) return true;
  const origin = req.headers.get("origin");
  return !origin || origin === allowed;
}

export async function POST(req: NextRequest) {
  if (!checkOrigin(req)) {
    return NextResponse.json({ error: "Forbidden origin" }, { status: 403 });
  }

  const body = await req.json();
  const endpoint = `/api/en/transaction/search`;
  const data = await yayaFetch({ method: "POST", endpoint, body });
  return NextResponse.json(data);
}
