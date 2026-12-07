"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Ladder from "@/components/Ladder";
import { card, checkbox, Eyebrow, IdealBadge, LockNote, primaryButton, textLink } from "@/components/ui";
import { RELATION_LABELS, type Relation } from "@/lib/relations";
import { PRICE_LABEL } from "@/lib/site-content";
import { loadAnswerString, loadEmail, loadRelation } from "@/lib/storage";

// De volledige uitslag zit achter de paywall. De score wordt hier bewust NIET
// berekend: alles wat geblurd is, is opvulling zonder echte gegevens, zodat de
// uitslag ook niet via de broncode of ontwikkeltools te achterhalen is.

export default function Result() {
  const router = useRouter();
  const [data, setData] = useState<{ answers: string; relation: Relation; email: string } | null>(null);
  const [waiver, setWaiver] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const answers = loadAnswerString();
    const relation = loadRelation();
    if (!answers || !relation) return router.replace("/quiz");
    const email = loadEmail();
    if (!email) return router.replace("/resultaat-email");
    setData({ answers, relation, email });
  }, [router]);

  if (!data) return <div className="screen-fill" aria-busy="true" />;

  async function checkout() {
    if (!data) return;
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers: data.answers, relation: data.relation, email: data.email, waiver }),
      });
      const json = await res.json();
      if (!res.ok || !json.url) throw new Error(json.error);
      window.location.href = json.url;
    } catch (err) {
      setError(err instanceof Error && err.message ? err.message : "Er ging iets mis. Probeer het opnieuw.");
      setLoading(false);
    }
  }

  return (
    // Mobiel: kop → geblurde ladder → CTA → rest van de geblurde uitslag.
    // Desktop: uitslag links, CTA rechts en sticky, zodat hij altijd in beeld blijft.
    <div className="bg-section">
      <div className="screen-fill mx-auto grid w-full max-w-site content-start gap-x-16 gap-y-[clamp(1rem,2.8svh,1.5rem)] px-5 py-[clamp(0.75rem,3svh,3rem)] sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:content-center">
        <div className="flex flex-col gap-[clamp(1rem,2.8svh,1.5rem)]">
          <div className="space-y-2">
            <Eyebrow>Jouw resultaat</Eyebrow>
            <h1 className="text-[clamp(1.75rem,min(7.5vw,4.6svh),2.5rem)] leading-tight font-bold tracking-[-0.02em]">
              Je uitslag staat klaar
            </h1>
            <p className="leading-relaxed font-medium text-muted">
              Op welke trede van de narcisme-ladder staat {RELATION_LABELS[data.relation].subject}? Je ziet het in je volledige rapport.
            </p>
          </div>

          <section className="relative overflow-hidden rounded-card" aria-label="Geblurde uitslag">
            <div aria-hidden className="pointer-events-none blur-[5px] select-none">
              <Ladder compact />
            </div>
            <LockNote>Je trede op de ladder staat in je volledige rapport.</LockNote>
          </section>
        </div>

        <aside className="self-start lg:sticky lg:top-6 lg:row-span-2">
          <div className={`${card} space-y-4 p-4 shadow-[0_12px_32px_rgba(16,27,54,0.08)] sm:p-6`}>
            <div className="hidden space-y-1 lg:block">
              <p className="text-xl font-bold text-navy">Je volledige Narcisme Rapport</p>
              <p className="text-sm leading-relaxed text-muted">
                Je trede op de ladder, je exacte score, de uitleg per categorie, je rode vlaggen en de vervolgstappen.
              </p>
            </div>

            <label className="flex items-start gap-3 text-sm leading-relaxed text-ink">
              <input type="checkbox" checked={waiver} onChange={(e) => setWaiver(e.target.checked)} className={checkbox} />
              <span>Ik ga akkoord met directe levering en weet dat ik daarmee afstand doe van mijn herroepingsrecht.</span>
            </label>

            <button type="button" onClick={checkout} disabled={!waiver || loading} className={primaryButton}>
              {loading ? "Even geduld…" : `Ontvang je volledige Narcisme Rapport – ${PRICE_LABEL}`}
            </button>

            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm text-muted">
              <span>Eenmalige betaling</span>
              <span aria-hidden className="text-line">·</span>
              <span>Direct in je mailbox</span>
              <span aria-hidden className="text-line">·</span>
              <IdealBadge />
            </div>

            {error && <p className="text-center text-sm font-medium text-red-600">{error}</p>}

            <p className="text-center text-xs text-muted">
              Het rapport gaat naar <span className="font-semibold text-navy">{data.email}</span>.{" "}
              <Link href="/resultaat-email" className={textLink}>
                Wijzigen
              </Link>
            </p>
          </div>
        </aside>

        <section className={`${card} relative overflow-hidden`} aria-label="Geblurde details">
          <div aria-hidden className="pointer-events-none space-y-5 p-5 blur-[6px] select-none">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-sm text-muted">Exacte score</p>
                <p className="text-4xl font-bold text-accent tabular-nums">00%</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted">Sterkste patroon</p>
                <p className="text-lg font-bold text-navy">Categorie</p>
              </div>
            </div>
            {["w-4/5", "w-3/5", "w-2/3", "w-2/5", "w-1/2"].map((w, i) => (
              <div key={i} className="space-y-2">
                <p className="font-semibold text-navy">Categorie {i + 1}</p>
                <div className="h-1.5 rounded-full bg-section">
                  <div className={`h-1.5 rounded-full bg-navy/20 ${w}`} />
                </div>
                <p className="text-sm text-ink">
                  Uitleg over wat dit gedrag inhoudt en hoe het eruitziet in de praktijk, met voorbeelden uit het dagelijks leven.
                </p>
              </div>
            ))}
            <p className="font-semibold text-navy">Jouw rode vlaggen</p>
            <p className="text-sm text-ink">De stellingen die je het vaakst herkent, met korte uitleg per stelling.</p>
            <p className="font-semibold text-navy">Wat kun je nu doen?</p>
            <p className="text-sm text-ink">Praktische vervolgstappen die passen bij jouw uitslag.</p>
          </div>
          <LockNote>
            Je exacte score, het sterkste patroon, de uitleg per categorie, je rode vlaggen en de vervolgstappen staan in je volledige rapport.
          </LockNote>
        </section>
      </div>
    </div>
  );
}
