import { NextRequest, NextResponse } from "next/server";
import { yayaFetch } from "@/lib/yaya";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const p = searchParams.get("p") || "1";

    const endpoint = `/api/en/transaction/find-by-user?p=${encodeURIComponent(p)}`; // Yaya API
    const data = await yayaFetch({ method: "GET", endpoint });
    return NextResponse.json(data);
  } catch (err) {
    console.error("GET /transactions/find-by-user error:", err);
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
