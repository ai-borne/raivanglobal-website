// Receives the consultation form and emails it through Resend. Stores nothing.
//
// Vercel environment variables:
//   RESEND_API_KEY  required  from resend.com
//   ENQUIRY_TO      required  inbox(es) that receive enquiries, comma separated
//   ENQUIRY_FROM    optional  a sender on a domain verified in Resend. Without it
//                             Resend's test sender is used, which only delivers to
//                             the Resend account owner's own address.

const clean = (value, max) =>
  typeof value === "string"
    ? value.replace(/[\u0000-\u001f\u007f]+/g, " ").trim().slice(0, max)
    : "";

const reply = (status, body) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });

export async function POST(request) {
  // A browser always sends Origin on a POST: refuse other sites' forms.
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (origin) {
    let from = "";
    try {
      from = new URL(origin).host;
    } catch {
      /* "null" and malformed origins are refused below */
    }
    if (from !== host) return reply(403, { error: "origin" });
  }

  let data;
  try {
    data = (request.headers.get("content-type") ?? "").includes("application/json")
      ? await request.json()
      : Object.fromEntries(await request.formData());
  } catch {
    return reply(400, { error: "body" });
  }
  if (!data || typeof data !== "object") return reply(400, { error: "body" });

  // Bots fill the hidden field: accept quietly and send nothing.
  if (clean(data.website, 10)) return reply(200, { ok: true });

  const name = clean(data.name, 120);
  const contact = clean(data.contact, 160);
  const kind = data.kind === "business" ? "A business" : "Personal or family";
  if (!name || contact.length < 5) return reply(422, { error: "fields" });

  const { RESEND_API_KEY, ENQUIRY_TO, ENQUIRY_FROM } = process.env;
  if (!RESEND_API_KEY || !ENQUIRY_TO) {
    console.error("Enquiry form: RESEND_API_KEY or ENQUIRY_TO is not set.");
    return reply(503, { error: "unconfigured" });
  }

  const isEmail = /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(contact);
  try {
    const sent = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: ENQUIRY_FROM || "RAIVAN website <onboarding@resend.dev>",
        to: ENQUIRY_TO.split(",").map((address) => address.trim()).filter(Boolean),
        subject: `Consultation request: ${name}`,
        text: `Name: ${name}\nContact: ${contact}\nFor: ${kind}\n\nSent from the RAIVAN Global website.`,
        ...(isEmail ? { reply_to: contact } : {}),
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!sent.ok) {
      // Status only: never log what the visitor wrote.
      console.error(`Enquiry form: Resend answered ${sent.status}.`);
      return reply(502, { error: "delivery" });
    }
  } catch {
    console.error("Enquiry form: Resend could not be reached.");
    return reply(502, { error: "delivery" });
  }
  return reply(200, { ok: true });
}
