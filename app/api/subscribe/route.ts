import { NextResponse } from "next/server";
import { EMAIL_PATTERN, getResend } from "@/lib/server";

export const runtime = "nodejs";

// Slaat het e-mailadres op als contact in Resend voor follow-up mails.
// Een fout hier mag de funnel nooit blokkeren: we geven altijd ok terug
// zolang het adres geldig is.
export async function POST(req: Request) {
  let email: unknown;
  try {
    ({ email } = await req.json());
  } catch {
    return NextResponse.json({ error: "Ongeldig verzoek" }, { status: 400 });
  }
  if (typeof email !== "string" || !EMAIL_PATTERN.test(email.trim())) {
    return NextResponse.json({ error: "Vul een geldig e-mailadres in." }, { status: 400 });
  }

  const audienceId = process.env.RESEND_AUDIENCE_ID;
  if (audienceId) {
    try {
      const { error } = await getResend().contacts.create({
        email: email.trim().toLowerCase(),
        unsubscribed: false,
        segments: [{ id: audienceId }],
      });
      if (error) console.warn("Resend contact niet opgeslagen:", error.message);
    } catch (err) {
      console.warn("Resend contact fout:", err);
    }
  }

  return NextResponse.json({ ok: true });
}
