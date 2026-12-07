import { CircleCheck } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { card, ScreenColumn, textLink } from "@/components/ui";
import { getStripe } from "@/lib/server";
import ClearProgress from "./ClearProgress";

export const metadata: Metadata = {
  title: "Bedankt | narcismecheck.nl",
  robots: { index: false },
};

async function getPaidEmail(sessionId: string | undefined): Promise<string | null> {
  if (!sessionId || !sessionId.startsWith("cs_")) return null;
  try {
    const session = await getStripe().checkout.sessions.retrieve(sessionId);
    if (session.payment_status !== "paid") return null;
    return session.customer_details?.email ?? session.customer_email ?? null;
  } catch {
    return null;
  }
}

export default async function BedanktPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const { session_id } = await searchParams;
  const email = await getPaidEmail(session_id);

  return (
    <div className="bg-section">
      <ScreenColumn className="justify-center gap-[clamp(1.5rem,5svh,2.5rem)]">
        <ClearProgress enabled={Boolean(email)} />

        <section className="space-y-3">
          <span className="flex size-12 items-center justify-center rounded-full bg-accent-soft">
            <CircleCheck className="size-6 text-accent" strokeWidth={1.75} aria-hidden />
          </span>
          <h1 className="text-[clamp(1.875rem,min(8vw,5svh),2.5rem)] font-bold tracking-[-0.02em]">Betaling gelukt!</h1>
          <p className="text-lg leading-relaxed text-ink">
            {email ? (
              <>
                Je rapport is onderweg naar <span className="font-semibold text-navy">{email}</span>. Check ook je spam.
              </>
            ) : (
              <>Je rapport is onderweg naar je mailbox. Check ook je spam.</>
            )}
          </p>
          <p className="text-sm text-muted">
            Na een paar minuten nog niets ontvangen? Neem dan{" "}
            <Link href="/contact" className={textLink}>
              contact
            </Link>{" "}
            met ons op.
          </p>
        </section>

        {/* UPSELL-PLACEHOLDER: vervang dit blok door je vervolgproduct, of verwijder het. */}
        <section className={`${card} border-dashed p-6`}>
          <p className="text-sm font-semibold text-accent">Volgende stap</p>
          <h2 className="mt-1 text-xl font-bold">[Naam vervolgproduct]</h2>
          <p className="mt-2 leading-relaxed text-ink">
            [Korte beschrijving van het vervolgproduct, bijvoorbeeld een e-book of werkboek over grenzen stellen.]
          </p>
          <a
            href="#"
            className="mt-4 inline-flex h-11 items-center rounded-btn bg-navy px-5 font-semibold text-white transition-colors hover:bg-navy-2"
          >
            [Knoptekst]
          </a>
        </section>
      </ScreenColumn>
    </div>
  );
}
