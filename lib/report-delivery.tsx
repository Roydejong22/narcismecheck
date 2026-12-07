import "server-only";
import type Stripe from "stripe";
import NarcismeRapport from "@/emails/NarcismeRapport";
import { REPORT_SUBJECT } from "./report-content";
import { isValidAnswerString, scoreAnswers, type ScoreResult } from "./scoring";
import { getFromEmail, getResend, getStripe, STRIPE_APP_TAG } from "./server";
import { getSiteUrl } from "./site-url";

export type PaidReport = { sessionId: string; email: string; result: ScoreResult };

export type ReportLookup =
  | { status: "paid"; report: PaidReport }
  | { status: "processing"; email: string | null } // bijv. iDEAL nog niet bevestigd
  | { status: "not_found" };

/** Leest een Checkout Session uit en geeft de uitslag terug als die betaald is en van deze site komt. */
export function reportFromSession(session: Stripe.Checkout.Session): ReportLookup {
  if (session.metadata?.app !== STRIPE_APP_TAG) return { status: "not_found" };

  const email = session.customer_details?.email ?? session.customer_email ?? null;
  if (session.payment_status !== "paid") {
    return session.status === "complete" ? { status: "processing", email } : { status: "not_found" };
  }

  const answers = session.metadata?.answers;
  if (!isValidAnswerString(answers) || !email) return { status: "not_found" };

  return { status: "paid", report: { sessionId: session.id, email, result: scoreAnswers(answers) } };
}

export async function lookupReport(sessionId: string | undefined): Promise<ReportLookup> {
  if (!sessionId || !/^cs_(test|live)_[A-Za-z0-9]+$/.test(sessionId)) return { status: "not_found" };
  try {
    return reportFromSession(await getStripe().checkout.sessions.retrieve(sessionId));
  } catch {
    return { status: "not_found" };
  }
}

/**
 * Verstuurt het rapport via Resend. Wordt aangeroepen door de webhook én door
 * de bedankpagina. De session.id is de idempotency key, dus hoe vaak dit ook
 * wordt aangeroepen, er gaat per betaling precies één mail uit.
 */
export async function sendReport(report: PaidReport): Promise<{ ok: true } | { ok: false; error: unknown }> {
  const { error } = await getResend().emails.send(
    {
      from: getFromEmail(),
      to: report.email,
      subject: REPORT_SUBJECT,
      react: <NarcismeRapport result={report.result} siteUrl={getSiteUrl()} />,
    },
    { idempotencyKey: `narcisme-rapport/${report.sessionId}` },
  );
  return error ? { ok: false, error } : { ok: true };
}
