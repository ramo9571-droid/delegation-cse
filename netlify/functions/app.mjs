import { createHash, timingSafeEqual } from "node:crypto";
import { APP_HTML_B64 } from "./app-html.mjs";

function sha256(s) {
  return createHash("sha256").update(s, "utf8").digest("hex");
}
function eq(a, b) {
  const ba = Buffer.from(a || "");
  const bb = Buffer.from(b || "");
  return ba.length === bb.length && timingSafeEqual(ba, bb);
}

export default async (req) => {
  const auth = req.headers.get("authorization") || "";
  const pw = auth.startsWith("Bearer ") ? auth.slice(7) : "";
  const expected = process.env.DELEGATION_CSE_PASSWORD_HASH || "";
  if (!pw || !expected || !eq(sha256(pw), expected)) {
    return new Response(JSON.stringify({ error: "unauthorized" }), {
      status: 401,
      headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
    });
  }
  const html = Buffer.from(APP_HTML_B64, "base64").toString("utf8");
  return new Response(html, {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
};
