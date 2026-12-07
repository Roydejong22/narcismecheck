import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { reportFromSession, sendReport } from "@/lib/report-delivery";
import { getStripe, getStripeWebhookSecret } from "@/lib/server";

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

  // Betalingen van andere sites op hetzelfde Stripe-account, of nog niet
  // betaalde sessies, leveren geen rapport op.
  const lookup = reportFromSession(event.data.object);
  if (lookup.status !== "paid") {
    return NextResponse.json({ received: true });
  }

  const sent = await sendReport(lookup.report);
  if (!sent.ok) {
    console.error(`Rapport voor ${lookup.report.sessionId} niet verstuurd:`, sent.error);
    // 500 zodat Stripe het later opnieuw probeert.
    return NextResponse.json({ error: "Versturen mislukt" }, { status: 500 });
  }

  return NextResponse.json({ received: true });
}
