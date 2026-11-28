import { sectors } from "@/data/sectors";
import { stages } from "@/data/site";

// Pitch submissions are forwarded as JSON to PITCH_WEBHOOK_URL (a Zapier/Make
// hook, a Slack workflow, your CRM's inbound endpoint, etc.). When it is not
// set, the contact page hides the form and shows the pitch email instead.

const MAX = { name: 200, email: 320, company: 200, message: 5000, deck: 2000 };

function str(v: unknown, max: number) {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

export async function POST(req: Request) {
  const hook = process.env.PITCH_WEBHOOK_URL;
  if (!hook) return Response.json({ error: "Pitch form is not configured." }, { status: 503 });

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real people leave this hidden field empty.
  if (str(body.website, 200)) return Response.json({ ok: true });

  const pitch = {
    name: str(body.name, MAX.name),
    email: str(body.email, MAX.email),
    company: str(body.company, MAX.company),
    sector: str(body.sector, 100),
    stage: str(body.stage, 50),
    message: str(body.message, MAX.message),
    deck: str(body.deck, MAX.deck),
  };

  const validSector = pitch.sector === "other" || sectors.some((s) => s.slug === pitch.sector);
  const validStage = !pitch.stage || (stages as readonly string[]).includes(pitch.stage);
  if (
    !pitch.name ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(pitch.email) ||
    !pitch.company ||
    !validSector ||
    !validStage ||
    pitch.message.length < 30 ||
    (pitch.deck && !/^https?:\/\/\S+\.\S+/.test(pitch.deck))
  ) {
    return Response.json({ error: "Some fields are missing or invalid." }, { status: 422 });
  }

  const res = await fetch(hook, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ ...pitch, receivedAt: new Date().toISOString() }),
  }).catch(() => null);

  if (!res?.ok) return Response.json({ error: "We couldn't send that. Please email us instead." }, { status: 502 });
  return Response.json({ ok: true });
}
