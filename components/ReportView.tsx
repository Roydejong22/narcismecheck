import { Flag, LifeBuoy, Phone } from "lucide-react";
import Ladder from "@/components/Ladder";
import { card } from "@/components/ui";
import {
  CATEGORIES_INTRO,
  CATEGORIES_TITLE,
  CATEGORY_CONTENT,
  HELP,
  NEXT_STEPS,
  NEXT_STEPS_TITLE,
  RED_FLAGS_INTRO,
  RED_FLAGS_NONE,
  RED_FLAGS_TITLE,
  RED_FLAG_EXPLANATIONS,
  REPORT_CLOSING,
  REPORT_INTRO,
  RUNG_MEANING,
  RUNG_MEANING_TITLE,
  TOTAL_SCORE_TEXT,
  TOTAL_SCORE_TITLE,
} from "@/lib/report-content";
import type { ScoreResult } from "@/lib/scoring";
import { ANSWER_OPTIONS, CATEGORY_NAME, LADDER } from "@/lib/site-content";

// Webversie van het Narcisme Rapport. Server component: de rapportteksten
// komen niet in de JavaScript van de browser terecht. Dezelfde teksten als de
// e-mail (zie /lib/report-content.ts).

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="text-xl font-bold tracking-[-0.01em] sm:text-2xl">{children}</h2>;
}

export default function ReportView({ result }: { result: ScoreResult }) {
  const rungLabel = LADDER[result.rung - 1].label;
  const topCategory = result.categories.find((c) => c.id === result.topCategory)!;

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Uitslag: score + ladder, samen in het eerste scherm */}
      {/* Mobiel: score → ladder → uitleg. Desktop: score en uitleg links, ladder rechts. */}
      <section className={`${card} grid gap-5 p-5 sm:p-8 lg:grid-cols-[1fr_1.1fr] lg:gap-x-10 lg:gap-y-4`}>
        <div className="space-y-3 lg:col-start-1 lg:row-start-1 lg:self-end">
          <p className="text-sm font-semibold text-muted">{TOTAL_SCORE_TITLE}</p>
          <div className="flex items-end gap-3">
            <p className="text-6xl leading-none font-bold tracking-[-0.03em] text-accent tabular-nums sm:text-7xl">
              {result.percent}%
            </p>
            <p className="pb-1 text-lg font-semibold text-navy">{rungLabel}</p>
          </div>
        </div>
        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
          <Ladder active={result.rung} compact />
        </div>
        <div className="space-y-4 lg:col-start-1 lg:row-start-2">
          <p className="leading-relaxed text-ink">{TOTAL_SCORE_TEXT}</p>
          <div className="rounded-btn bg-accent-soft px-4 py-3">
            <p className="text-sm text-muted">Sterkste patroon</p>
            <p className="font-semibold text-navy">
              {CATEGORY_NAME[topCategory.id]} <span className="text-accent tabular-nums">· {topCategory.percent}%</span>
            </p>
          </div>
        </div>
      </section>

      {/* Persoonlijke opening */}
      <section className={`${card} space-y-3 p-5 sm:p-8`}>
        <p className="font-semibold text-navy">{REPORT_INTRO.greeting}</p>
        {REPORT_INTRO.paragraphs.map((t) => (
          <p key={t} className="leading-relaxed text-ink">
            {t}
          </p>
        ))}
      </section>

      {/* Per categorie */}
      <section className={`${card} p-5 sm:p-8`}>
        <SectionTitle>{CATEGORIES_TITLE}</SectionTitle>
        <p className="mt-2 leading-relaxed text-muted">{CATEGORIES_INTRO}</p>
        <div className="mt-6 divide-y divide-line">
          {result.categories.map((cat) => {
            const isTop = cat.id === result.topCategory;
            return (
              <div key={cat.id} className="space-y-3 py-5 first:pt-0 last:pb-0">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-semibold">{CATEGORY_NAME[cat.id]}</h3>
                  <span className={`font-semibold tabular-nums ${isTop ? "text-accent" : "text-navy"}`}>{cat.percent}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-section">
                  <div
                    className={`h-full rounded-full ${isTop ? "bg-accent" : "bg-navy/25"}`}
                    style={{ width: `${Math.max(cat.percent, 2)}%` }}
                  />
                </div>
                <p className="leading-relaxed text-ink">{CATEGORY_CONTENT[cat.id].explanation}</p>
                <p className="leading-relaxed text-ink">
                  <span className="font-semibold text-navy">In een relatie: </span>
                  {CATEGORY_CONTENT[cat.id].inRelationship}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Rode vlaggen */}
      <section className={`${card} p-5 sm:p-8`}>
        <SectionTitle>{RED_FLAGS_TITLE}</SectionTitle>
        {result.redFlags.length === 0 ? (
          <p className="mt-2 leading-relaxed text-ink">{RED_FLAGS_NONE}</p>
        ) : (
          <>
            <p className="mt-2 leading-relaxed text-muted">{RED_FLAGS_INTRO}</p>
            <ul className="mt-6 space-y-3">
              {result.redFlags.map((flag) => (
                <li key={flag.id} className="flex gap-3 rounded-btn border border-line p-4">
                  <Flag className="mt-0.5 size-[18px] shrink-0 text-accent" strokeWidth={1.75} aria-hidden />
                  <div className="space-y-1">
                    <p className="font-semibold text-navy">
                      &ldquo;{flag.text}&rdquo;{" "}
                      <span className="font-medium whitespace-nowrap text-accent">({ANSWER_OPTIONS[flag.answer].label})</span>
                    </p>
                    <p className="leading-relaxed text-ink">{RED_FLAG_EXPLANATIONS[flag.id]}</p>
                  </div>
                </li>
              ))}
            </ul>
          </>
        )}
      </section>

      {/* Wat betekent dit */}
      <section className={`${card} space-y-3 p-5 sm:p-8`}>
        <SectionTitle>{RUNG_MEANING_TITLE}</SectionTitle>
        {RUNG_MEANING[result.rung].map((t) => (
          <p key={t} className="leading-relaxed text-ink">
            {t}
          </p>
        ))}
      </section>

      {/* Vervolgstappen */}
      <section className={`${card} p-5 sm:p-8`}>
        <SectionTitle>{NEXT_STEPS_TITLE}</SectionTitle>
        <ol className="mt-6 space-y-5">
          {NEXT_STEPS.map((step, i) => (
            <li key={step.title} className="flex gap-4">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-accent-soft text-sm font-bold text-accent tabular-nums">
                {i + 1}
              </span>
              <div className="space-y-1">
                <h3 className="font-semibold">{step.title}</h3>
                <p className="leading-relaxed text-ink">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Hulp */}
      <section className="rounded-card bg-navy p-5 text-white sm:p-8">
        <div className="flex items-center gap-3">
          <LifeBuoy className="size-5 text-[#A48BF2]" strokeWidth={1.75} aria-hidden />
          <h2 className="text-xl font-bold text-white sm:text-2xl">{HELP.title}</h2>
        </div>
        <p className="mt-3 leading-relaxed text-white/80">{HELP.text}</p>
        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
          <a
            href="tel:08002000"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-btn bg-white px-5 font-semibold text-navy transition-colors hover:bg-accent-soft"
          >
            <Phone className="size-4" strokeWidth={2} aria-hidden />
            Veilig Thuis: 0800-2000
          </a>
          <a
            href="tel:112"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-btn border border-white/20 px-5 font-semibold text-white transition-colors hover:bg-white/10"
          >
            Acuut gevaar: 112
          </a>
        </div>
        <p className="mt-3 text-sm text-white/60">{HELP.lines[0]}</p>
      </section>

      <section className="space-y-1 px-1 pt-2 leading-relaxed text-ink">
        {REPORT_CLOSING.map((t) => (
          <p key={t}>{t}</p>
        ))}
      </section>
    </div>
  );
}
