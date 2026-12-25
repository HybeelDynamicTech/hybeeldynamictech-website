import { schema, names } from "@/data/inquiry";
import { site as s } from "@/data/siteConfig";
const hits = new Map<string, number[]>();
export async function POST(req: Request) {
  const fail = (status: number) => Response.json({ ok: false }, { status });
  if (!req.headers.get("content-type")?.startsWith("application/json"))
    return fail(415);
  const origin = req.headers.get("origin");
  if (
    origin &&
    new URL(req.url).host !== URL.parse(origin)?.host &&
    req.headers.get("host") !== URL.parse(origin)?.host
  )
    return fail(403);
  if (Number(req.headers.get("content-length")) > 32000) return fail(413);
  const raw = await req.text();
  if (raw.length > 32000) return fail(413);
  let data;
  try {
    data = JSON.parse(raw);
  } catch {
    return fail(400);
  }
  const parsed = schema.safeParse(data);
  if (!parsed.success) return fail(422);
  const b = parsed.data,
    now = Date.now(),
    ip =
      req.headers.get("x-real-ip") ||
      req.headers.get("x-forwarded-for")?.split(",")[0] ||
      "local";
  for (const [key, list] of hits)
    if (list[list.length - 1] < now - 60000) hits.delete(key);
  const recent = (hits.get(ip) || []).filter((x) => x > now - 60000);
  if (recent.length >= 5) return fail(429);
  hits.set(ip, [...recent, now]);
  const {
    RESEND_API_KEY: key,
    INQUIRY_FROM: from,
    INQUIRY_WEBHOOK_URL: hook,
  } = process.env;
  const text = Object.entries(s.labels)
    .map(
      ([k, label]) =>
        label +
        " — " +
        (k === "services" ? names(b) : b[k as keyof typeof b] || "—"),
    )
    .join("\n");
  const email = {
    to: s.emails,
    subject: s.name + " project inquiry",
    reply_to: b.email,
    text,
  };
  const direct = !!(key && from);
  if (!direct && !hook?.startsWith("https://")) return fail(503);
  try {
    const result = await fetch(
      direct ? "https://api.resend.com/emails" : hook!,
      {
        method: "POST",
        redirect: "error",
        headers: {
          "Content-Type": "application/json",
          ...(direct ? { Authorization: "Bearer " + key } : {}),
        },
        body: JSON.stringify(
          direct ? { ...email, from } : { ...email, brief: b },
        ),
        signal: AbortSignal.timeout(9000),
      },
    );
    if (!result.ok) return fail(502);
    return Response.json({ ok: true });
  } catch {
    return fail(502);
  }
}
