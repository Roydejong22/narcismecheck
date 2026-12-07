import { Clock, MailCheck } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { after } from "next/server";
import ReportView from "@/components/ReportView";
import { Eyebrow, ScreenColumn, textLink } from "@/components/ui";
import { lookupReport, sendReport } from "@/lib/report-delivery";
import ClearProgress from "./ClearProgress";

export const metadata: Metadata = {
  title: "Jouw Narcisme Rapport | narcismecheck.nl",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function BedanktPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const { session_id } = await searchParams;
  const lookup = await lookupReport(session_id);

  // Betaald: toon het rapport direct op de pagina.
  if (lookup.status === "paid") {
    const { report } = lookup;

    // Vangnet naast de webhook: verstuur de mail ook vanaf hier, nadat de pagina
    // al naar de bezoeker is gestuurd. Zelfde idempotency key als de webhook,
    // dus er gaat nooit een tweede mail uit.
    after(async () => {
      const sent = await sendReport(report).catch((error) => ({ ok: false as const, error }));
      if (!sent.ok) console.error(`Rapport voor ${report.sessionId} niet verstuurd vanaf /bedankt:`, sent.error);
    });

    return (
      <div className="bg-section">
        <ClearProgress enabled />
        <div className="mx-auto w-full max-w-4xl px-5 py-[clamp(1.25rem,4svh,3rem)] sm:px-8">
          <header className="mb-[clamp(1rem,3svh,2rem)] space-y-2">
            <Eyebrow>Betaling gelukt</Eyebrow>
            <h1 className="text-[clamp(1.875rem,min(8vw,5svh),2.75rem)] leading-tight font-bold tracking-[-0.02em]">
              Jouw Narcisme Rapport
            </h1>
            <p className="flex items-start gap-2 text-sm leading-relaxed text-muted sm:items-center">
              <MailCheck className="mt-0.5 size-4 shrink-0 text-accent sm:mt-0" strokeWidth={1.75} aria-hidden />
              <span>
                We sturen dit rapport ook naar <span className="font-semibold text-navy">{report.email}</span>. Check ook je spam.
              </span>
            </p>
          </header>

          <ReportView result={report.result} />
        </div>
      </div>
    );
  }

  // Betaling nog in behandeling (komt zelden voor bij iDEAL/Bancontact).
  if (lookup.status === "processing") {
    return (
      <div className="bg-section">
        <ScreenColumn className="justify-center gap-4">
          <span className="flex size-12 items-center justify-center rounded-full bg-accent-soft">
            <Clock className="size-6 text-accent" strokeWidth={1.75} aria-hidden />
          </span>
          <h1 className="text-[clamp(1.875rem,min(8vw,5svh),2.5rem)] font-bold tracking-[-0.02em]">Je betaling wordt verwerkt</h1>
          <p className="text-lg leading-relaxed text-ink">
            Zodra je bank de betaling heeft bevestigd, ontvang je het rapport per mail
            {lookup.email ? (
              <>
                {" "}op <span className="font-semibold text-navy">{lookup.email}</span>
              </>
            ) : null}
            . Ververs deze pagina over een minuut om het hier te bekijken.
          </p>
        </ScreenColumn>
      </div>
    );
  }

  // Geen (geldige) betaling gevonden.
  return (
    <div className="bg-section">
      <ScreenColumn className="justify-center gap-4">
        <h1 className="text-[clamp(1.875rem,min(8vw,5svh),2.5rem)] font-bold tracking-[-0.02em]">We kunnen je rapport niet vinden</h1>
        <p className="text-lg leading-relaxed text-ink">
          Heb je betaald? Dan staat je rapport ook in je mailbox. Check ook je spam. Nog niets ontvangen? Neem dan{" "}
          <Link href="/contact" className={textLink}>
            contact
          </Link>{" "}
          met ons op.
        </p>
      </ScreenColumn>
    </div>
  );
}
