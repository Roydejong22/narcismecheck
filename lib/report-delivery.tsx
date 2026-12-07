import "server-only";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { renderToBuffer } from "@react-pdf/renderer";
import type Stripe from "stripe";
import NarcismeRapport from "@/emails/NarcismeRapport";
import RapportPdf from "@/emails/RapportPdf";
import { isRelation } from "./relations";
import { REPORT_PDF_FILENAME, REPORT_SUBJECT } from "./report-content";
import { isValidAnswerString, scoreAnswers, type ScoreResult } from "./scoring";
import { getFromEmail, getResend, getStripe, STRIPE_APP_TAG } from "./server";
import { getSiteUrl } from "./site-url";

export type PaidReport = { sessionId: string; email: string; result: ScoreResult; createdAt: Date };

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
  // Betalingen van vóór de keuze partner / ex / familielid gingen altijd over de partner.
  const relation = isRelation(session.metadata?.relation) ? session.metadata.relation : "partner";

  return {
    status: "paid",
    report: { sessionId: session.id, email, result: scoreAnswers(answers, relation), createdAt: new Date(session.created * 1000) },
  };
}

export async function lookupReport(sessionId: string | undefined): Promise<ReportLookup> {
  if (!sessionId || !/^cs_(test|live)_[A-Za-z0-9]+$/.test(sessionId)) return { status: "not_found" };
  try {
    return reportFromSession(await getStripe().checkout.sessions.retrieve(sessionId));
  } catch {
    return { status: "not_found" };
  }
}

let logoCache: Buffer | undefined;
async function getLogo(): Promise<Buffer> {
  logoCache ??= await readFile(join(process.cwd(), "public", "logo.png"));
  return logoCache;
}

/** Maakt de PDF-versie van het rapport. */
export async function renderReportPdf(report: PaidReport): Promise<Buffer> {
  return renderToBuffer(<RapportPdf result={report.result} logo={await getLogo()} createdAt={report.createdAt} />);
}

/**
 * Verstuurt het rapport via Resend, met de PDF als bijlage. Wordt aangeroepen
 * door de bedankpagina (zodra de klant daar landt) en door de webhook (voor wie
 * de pagina sluit). De session.id is de idempotency key, dus er gaat per
 * betaling precies één mail uit.
 */
export async function sendReport(report: PaidReport): Promise<{ ok: true } | { ok: false; error: unknown }> {
  const pdf = await renderReportPdf(report);

  const { error } = await getResend().emails.send(
    {
      from: getFromEmail(),
      to: report.email,
      subject: REPORT_SUBJECT,
      react: <NarcismeRapport result={report.result} siteUrl={getSiteUrl()} />,
      attachments: [{ filename: REPORT_PDF_FILENAME, content: pdf, contentType: "application/pdf" }],
    },
    { idempotencyKey: `narcisme-rapport/${report.sessionId}` },
  );

  // Deze key is al gebruikt: de mail voor deze betaling is dus al verstuurd
  // (door de webhook of de bedankpagina). Geen tweede mail, geen fout.
  if (error?.name === "invalid_idempotent_request") return { ok: true };

  return error ? { ok: false, error } : { ok: true };
}
