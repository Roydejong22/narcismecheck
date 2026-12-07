import { CATEGORIES, LADDER } from "@/lib/site-content";

// Voorbeelduitslag voor de hero. Duidelijk gelabeld als voorbeeld: dit zijn
// geen echte gegevens van een bezoeker.
const EXAMPLE_RUNG = 3;
const EXAMPLE_SCORES = [44, 56, 75, 50, 63];

/** Visual voor de hero: een voorbeeld van het rapport, opgebouwd in code. */
export default function ReportPreview() {
  const top = EXAMPLE_SCORES.indexOf(Math.max(...EXAMPLE_SCORES));

  return (
    <figure
      aria-label="Voorbeeld van een uitslag"
      className="w-full rounded-card border border-line bg-surface p-4 shadow-[0_12px_32px_rgba(16,27,54,0.08)] sm:p-6"
    >
      <div className="flex items-baseline justify-between gap-4">
        <p className="text-base font-bold text-navy">Narcisme Rapport</p>
        <p className="rounded-md bg-accent-soft px-2 py-0.5 text-xs font-medium text-accent">Voorbeelduitslag</p>
      </div>

      <ol className="mt-4 space-y-1" aria-hidden>
        {[...LADDER].reverse().map((step) => {
          const active = step.rung === EXAMPLE_RUNG;
          return (
            <li
              key={step.rung}
              className={`flex h-[clamp(1.75rem,4svh,2.25rem)] items-center gap-2 rounded-lg border px-2 text-[13px] ${
                active ? "border-accent bg-accent-soft font-semibold text-navy" : "border-line text-ink"
              }`}
              style={{ marginLeft: `${(5 - step.rung) * 6}%` }}
            >
              <span
                className={`flex size-5 items-center justify-center rounded text-[11px] font-semibold tabular-nums ${
                  active ? "bg-accent text-white" : "bg-section text-muted"
                }`}
              >
                {step.rung}
              </span>
              {step.label}
            </li>
          );
        })}
      </ol>

      <div className="mt-5 border-t border-line pt-4">
        <p className="text-xs font-medium text-muted">Score per categorie</p>
        <ul className="mt-3 space-y-[clamp(0.5rem,1.4svh,0.75rem)]" aria-hidden>
          {CATEGORIES.map((cat, i) => (
            <li key={cat.id} className="grid grid-cols-[1fr_2.5rem] items-center gap-x-3 gap-y-1">
              <span className="truncate text-[13px] text-ink">{cat.name.replace(/ \(.*\)$/, "")}</span>
              <span className={`text-right text-xs font-semibold tabular-nums ${i === top ? "text-accent" : "text-muted"}`}>
                {EXAMPLE_SCORES[i]}%
              </span>
              <span className="col-span-2 h-1.5 overflow-hidden rounded-full bg-section">
                <span
                  className={`block h-full rounded-full ${i === top ? "bg-accent" : "bg-navy/20"}`}
                  style={{ width: `${EXAMPLE_SCORES[i]}%` }}
                />
              </span>
            </li>
          ))}
        </ul>
      </div>
    </figure>
  );
}
