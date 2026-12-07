import { NextResponse } from "next/server";
import type Stripe from "stripe";
import NarcismeRapport from "@/emails/NarcismeRapport";
import { REPORT_SUBJECT } from "@/lib/report-content";
import { isValidAnswerString, scoreAnswers } from "@/lib/scoring";
import { getFromEmail, getResend, getStripe, getStripeWebhookSecret, STRIPE_APP_TAG } from "@/lib/server";
import { getSiteUrl } from "@/lib/site-url";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const signature = req.headers.get("stripe-signature");
  if (!signature) {
    return NextResponse.json({ error: "Geen signature" }, { status: 400 });
  }

  // De ruwe body is nodig voor de signature-check.
  const rawBody = await req.text();
  let event: Stripe.Event;
  try {
    event = getStripe().webhooks.constructEvent(rawBody, signature, getStripeWebhookSecret());
  } catch (err) {
    console.error("Webhook signature ongeldig:", err);
    return NextResponse.json({ error: "Ongeldige signature" }, { status: 400 });
  }

  // checkout.session.completed: betaling direct gelukt (kaart, meestal ook iDEAL/Bancontact)
  // checkout.session.async_payment_succeeded: betaling die later alsnog lukte
  if (
    event.type !== "checkout.session.completed" &&
    event.type !== "checkout.session.async_payment_succeeded"
  ) {
    return NextResponse.json({ received: true });
  }

  const session = event.data.object;
  if (session.metadata?.app !== STRIPE_APP_TAG) {
    // Betaling van een andere site op hetzelfde Stripe-account: negeren.
    return NextResponse.json({ received: true });
  }
  if (session.payment_status !== "paid") {
    // Nog niet betaald: we wachten op async_payment_succeeded.
    return NextResponse.json({ received: true });
  }

  const answers = session.metadata?.answers;
  const email = session.customer_details?.email ?? session.customer_email;
  if (!isValidAnswerString(answers) || !email) {
    // Niet opnieuw proberen heeft geen zin: log en bevestig.
    console.error(`Sessie ${session.id} mist geldige antwoorden of e-mail`);
    return NextResponse.json({ received: true });
  }

  const result = scoreAnswers(answers);

  // Idempotent: dezelfde sessie levert nooit twee rapporten op, ook niet als
  // Stripe het event opnieuw stuurt of beide events binnenkomen.
  const { error } = await getResend().emails.send(
    {
      from: getFromEmail(),
      to: email,
      subject: REPORT_SUBJECT,
      react: <NarcismeRapport result={result} siteUrl={getSiteUrl()} />,
    },
    { idempotencyKey: `narcisme-rapport/${session.id}` },
  );

  if (error) {
    console.error(`Rapport voor ${session.id} niet verstuurd:`, error);
    // 500 zodat Stripe het later opnieuw probeert.
    return NextResponse.json({ error: "Versturen mislukt" }, { status: 500 });
  }

  return NextResponse.json({ received: true });
}
