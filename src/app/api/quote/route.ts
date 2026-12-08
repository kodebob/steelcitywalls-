import { NextResponse } from "next/server";

// Sends each estimate request to your inbox via Resend (https://resend.com, free tier is plenty).
// Set these in Vercel → Project → Settings → Environment Variables:
//   RESEND_API_KEY      your Resend API key
//   QUOTE_TO_EMAIL      where leads go (default info@steelcitywalls.com)
//   QUOTE_FROM_EMAIL    a sender on your verified domain, e.g. "Steel City Website <quotes@steelcitywalls.com>"

const clean = (v: unknown, max = 2000) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }

  // Bots fill the hidden field; pretend it worked.
  if (clean(body.company)) return NextResponse.json({ ok: true });

  const lead = {
    name: clean(body.name, 120),
    phone: clean(body.phone, 40),
    address: clean(body.address, 200),
    projectType: clean(body.projectType, 80),
    details: clean(body.details),
    page: clean(body.page, 200),
  };

  if (!lead.name || !lead.phone || !lead.address || !lead.projectType) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    if (process.env.NODE_ENV !== "production") {
      console.log("[quote] New lead (RESEND_API_KEY not set, not emailed):", lead);
      return NextResponse.json({ ok: true });
    }
    console.error("[quote] RESEND_API_KEY is not set — lead not delivered:", lead);
    return NextResponse.json({ error: "Email not configured" }, { status: 500 });
  }

  const rows = [
    ["Name", lead.name],
    ["Phone", lead.phone],
    ["Address / ZIP", lead.address],
    ["Project", lead.projectType],
    ["Details", lead.details || "—"],
    ["Page", lead.page || "/"],
  ];

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.QUOTE_FROM_EMAIL || "Steel City Website <quotes@steelcitywalls.com>",
      to: [process.env.QUOTE_TO_EMAIL || "info@steelcitywalls.com"],
      subject: `New estimate request: ${lead.projectType} — ${lead.name}`,
      text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
      html: `<h2>New estimate request</h2><table cellpadding="6">${rows
        .map(([k, v]) => `<tr><td><b>${k}</b></td><td>${esc(v).replace(/\n/g, "<br>")}</td></tr>`)
        .join("")}</table><p><a href="tel:${esc(lead.phone)}">Call ${esc(lead.name)}</a></p>`,
    }),
  });

  if (!res.ok) {
    console.error("[quote] Resend error", res.status, await res.text(), lead);
    return NextResponse.json({ error: "Could not send" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
