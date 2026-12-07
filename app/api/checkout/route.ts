import { NextResponse } from "next/server";
import { EMAIL_PATTERN, getStripe, STRIPE_APP_TAG } from "@/lib/server";
import { isRelation } from "@/lib/relations";
import { isValidAnswerString } from "@/lib/scoring";
import { PRICE_CENTS, QUIZ_VERSION } from "@/lib/site-content";
import { getRequestOrigin } from "@/lib/site-url";

export const runtime = "nodejs";

export async function POST(req: Request) {
  let body: { answers?: unknown; relation?: unknown; email?: unknown; waiver?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Ongeldig verzoek" }, { status: 400 });
  }

  const { answers, relation, email, waiver } = body;
  if (!isValidAnswerString(answers) || !isRelation(relation)) {
    return NextResponse.json({ error: "De quiz is niet volledig ingevuld." }, { status: 400 });
  }
  if (typeof email !== "string" || !EMAIL_PATTERN.test(email.trim())) {
    return NextResponse.json({ error: "Vul een geldig e-mailadres in." }, { status: 400 });
  }
  if (waiver !== true) {
    return NextResponse.json(
      { error: "Ga akkoord met directe levering om verder te gaan." },
      { status: 400 },
    );
  }

  // Terug naar het domein waar de klant vandaan komt (bijv. https://narcismecheck.nl),
  // nooit naar localhost.
  const siteUrl = getRequestOrigin(req);

  try {
    const session = await getStripe().checkout.sessions.create({
      mode: "payment",
      // Filter op de methodes die in je Stripe Dashboard aan staan.
      allowed_payment_method_types: ["ideal", "bancontact", "card"],
      locale: "nl",
      customer_email: email.trim(),
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "eur",
            unit_amount: PRICE_CENTS,
            product_data: {
              name: "Narcisme Rapport",
              description: "Persoonlijk rapport met je score op de narcisme-ladder en uitleg per categorie, direct per e-mail.",
            },
          },
        },
      ],
      metadata: {
        // Het Stripe-account wordt ook door andere sites gebruikt: hiermee
        // herkent de webhook alleen de eigen betalingen.
        app: STRIPE_APP_TAG,
        answers,
        relation,
        v: QUIZ_VERSION,
        // Bewijs dat de klant afstand deed van het herroepingsrecht (digitale inhoud)
        waiver_accepted_at: new Date().toISOString(),
      },
      payment_intent_data: {
        metadata: { app: STRIPE_APP_TAG },
        // Op het kaartafschrift: "ELVYN* NARCISMECHECK" in plaats van "ELVYN - EBOOK"
        statement_descriptor_suffix: "NARCISMECHECK",
      },
      success_url: `${siteUrl}/bedankt?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/resultaat`,
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error("Stripe checkout fout:", err);
    return NextResponse.json(
      { error: "Betalen lukt even niet. Probeer het zo opnieuw." },
      { status: 500 },
    );
  }
}
