// lib/yaya.ts
import crypto from "crypto";

const API_KEY = process.env.YAYA_API_KEY!;
const API_SECRET = process.env.YAYA_API_SECRET!;
// const BASE_URL = "https://sandbox.yayawallet.com";
const BASE_URL = process.env.YAYA_API_BASE || "https://sandbox.yayawallet.com";


export function signRequest(endpoint: string, body: string) {
  const signature = crypto
    .createHmac("sha256", API_SECRET)
    .update(endpoint + body)
    .digest("hex");

  return {
    "Content-Type": "application/json",
    "X-Api-Key": API_KEY,
    "X-Signature": signature,
  };
}

export async function yayaFetch({
  method,
  endpoint,
  body = "",
}: {
  method: "GET" | "POST";
  endpoint: string;
  body?: string;
}) {
  const headers = signRequest(endpoint, body);
  const res = await fetch(`${BASE_URL}${endpoint}`, {
    method,
    headers,
    body: method === "POST" ? body : undefined,
  });

  if (!res.ok) {
    throw new Error(`Yaya API error: ${res.status} ${res.statusText}`);
  }

  return res.json();
}
