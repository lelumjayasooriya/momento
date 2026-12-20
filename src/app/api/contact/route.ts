import { NextResponse } from "next/server";
import { validateEnquiry, type Enquiry } from "@/lib/contact";
import { site } from "@/data/site";

export async function POST(request: Request) {
  if (Number(request.headers.get("content-length")) > 20_000) {
    return NextResponse.json({ error: "That message is too long." }, { status: 413 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: people never see the "website" field. Report success so bots learn nothing.
  if (body && typeof body === "object" && (body as { website?: unknown }).website) {
    return NextResponse.json({ ok: true });
  }

  const result = validateEnquiry(body);
  if (!result.ok) {
    return NextResponse.json({ error: "Please check the highlighted fields.", errors: result.errors }, { status: 422 });
  }

  try {
    await sendEnquiryEmail(result.data);
  } catch (error) {
    console.error("Enquiry email failed", error);
    return NextResponse.json(
      { error: `We couldn't send that just now. Please email ${site.email} or message us on Instagram.` },
      { status: 502 },
    );
  }
  return NextResponse.json({ ok: true });
}

/** STUB: no email is sent yet. To go live with Resend (resend.com), for example:
 *    1. npm install resend
 *    2. Add RESEND_API_KEY to your host's environment variables (never commit it).
 *    3. Replace the body below with:
 *         const resend = new Resend(process.env.RESEND_API_KEY);
 *         await resend.emails.send({
 *           from: "Momento website <enquiries@your-domain>",
 *           to: site.email,
 *           replyTo: enquiry.email,
 *           subject: `New ${enquiry.eventType} enquiry from ${enquiry.name}`,
 *           text: Object.entries(enquiry).map(([k, v]) => `${k}: ${v}`).join("\n"),
 *         });
 */
async function sendEnquiryEmail(enquiry: Enquiry) {
  console.info(`[contact] New ${enquiry.eventType} enquiry from ${enquiry.name} (email not configured yet)`);
}
