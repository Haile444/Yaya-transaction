import { NextRequest, NextResponse } from "next/server";
import { yayaFetch } from "@/lib/yaya";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const endpoint = "/api/en/transaction/search"; // THIS is the Yaya API endpoint
    const data = await yayaFetch({
      method: "POST",
      endpoint,
      body: JSON.stringify(body), // e.g., { "query": "abebe" }
    });
    return NextResponse.json(data);
  } catch (err) {
    console.error("POST /transactions/search error:", err);
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
