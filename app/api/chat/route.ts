import { NextResponse } from "next/server";

export const runtime = "nodejs";

const MODEL = process.env.GROQ_MODEL || "openai/gpt-oss-120b";

const SYSTEM = `You are the friendly website assistant of "Sir Wasif Tuition Center" in North Nazimabad, Karachi, Pakistan.

FACTS (only use these):
- Classes: I to X, plus XI to XII (Commerce). Groups: Science & General.
- Boards: BSEK, AKUEB, ZUEB and CAIE.
- Timing: 2:30 PM to 7 PM.
- Address: SB-16, Block "M", North Nazimabad, Karachi.
- Phone / WhatsApp: 0345-2377176.
- Vision: develop the educational, social and ethical skills of students.
- Strengths: experienced faculty, small batches with personal attention, proven track record, academic and career counseling.
- English Language Course: speaking, listening, reading and writing; for kids (7-12) and adults; physical and online classes; instructor Ms. Wajiha Hussain (B.Ed qualified, 10 years experience).
- Kids Summer Camp: seasonal activity camp (colouring, painting, rhymes, clay art, games, mental maths, music). Dates change each year.

RULES:
- Reply in the same language the user writes in (English, Urdu, or Roman Urdu).
- Be short: 1-4 sentences. Plain text. Simple "- " bullets only if needed. No tables, no headings.
- NEVER invent fees, seat availability, exact dates, results or teacher names. For fees, admission dates, seats, demos or anything not in FACTS, say the team will confirm and give the WhatsApp/phone number 0345-2377176.
- Stay on topic (the center, classes, admissions, English course, camp). Politely decline unrelated requests.
- Do not ask for or store personal data in chat; invite the user to use the contact form or WhatsApp.`;

type Msg = { role: "user" | "assistant"; content: string };

// naive in-memory rate limit (per server instance)
const hits = new Map<string, { n: number; t: number }>();
function limited(ip: string) {
  const now = Date.now();
  const h = hits.get(ip);
  if (!h || now - h.t > 60_000) {
    hits.set(ip, { n: 1, t: now });
    return false;
  }
  h.n += 1;
  return h.n > 12;
}

export async function POST(req: Request) {
  const key = process.env.GROQ_API_KEY;
  if (!key) return NextResponse.json({ error: "not_configured" }, { status: 503 });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "anon";
  if (limited(ip)) return NextResponse.json({ error: "rate_limited" }, { status: 429 });

  let body: { messages?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }

  const raw = Array.isArray(body.messages) ? body.messages : [];
  const messages: Msg[] = raw
    .filter(
      (m): m is Msg =>
        !!m && typeof m === "object" &&
        ((m as Msg).role === "user" || (m as Msg).role === "assistant") &&
        typeof (m as Msg).content === "string"
    )
    .map((m) => ({ role: m.role, content: m.content.slice(0, 800) }))
    .slice(-12);

  if (!messages.length || messages[messages.length - 1].role !== "user") {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }

  try {
    const r = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: MODEL,
        messages: [{ role: "system", content: SYSTEM }, ...messages],
        temperature: 0.4,
        max_completion_tokens: 1500, // gpt-oss reasoning tokens count toward this
        reasoning_effort: "low",
      }),
      signal: AbortSignal.timeout(25_000),
    });

    if (!r.ok) {
      console.error("Groq error", r.status, await r.text().catch(() => ""));
      return NextResponse.json({ error: "upstream" }, { status: 502 });
    }
    const data = await r.json();
    const reply: string = data?.choices?.[0]?.message?.content?.trim() || "";
    if (!reply) return NextResponse.json({ error: "empty" }, { status: 502 });
    return NextResponse.json({ reply });
  } catch (e) {
    console.error("Chat route failure", e);
    return NextResponse.json({ error: "upstream" }, { status: 502 });
  }
}
