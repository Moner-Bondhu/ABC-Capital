// Newsletter signups are forwarded as JSON to NEWSLETTER_WEBHOOK_URL (your
// email tool's inbound hook, Zapier/Make, etc.). When it is not set, the
// signup forms are not rendered at all.

export async function POST(req: Request) {
  const hook = process.env.NEWSLETTER_WEBHOOK_URL;
  if (!hook) return Response.json({ error: "Newsletter is not configured." }, { status: 503 });

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real people leave this hidden field empty.
  if (typeof body.website === "string" && body.website.trim()) return Response.json({ ok: true });

  const email = typeof body.email === "string" ? body.email.trim().slice(0, 320) : "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: "Enter a valid email address." }, { status: 422 });
  }

  const res = await fetch(hook, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ email, subscribedAt: new Date().toISOString() }),
  }).catch(() => null);

  if (!res?.ok) return Response.json({ error: "We couldn't subscribe you. Please try again later." }, { status: 502 });
  return Response.json({ ok: true });
}
