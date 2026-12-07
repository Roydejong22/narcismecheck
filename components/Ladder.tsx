import { LADDER, type Rung } from "@/lib/site-content";

/**
 * De narcisme-ladder: vijf treden die trapsgewijs inspringen. `compact`
 * gebruikt lagere rijen, zodat de ladder samen met de CTA in de eerste
 * viewport past.
 */
export default function Ladder({ active, compact = false }: { active?: Rung; compact?: boolean }) {
  return (
    <ol className={compact ? "space-y-1" : "space-y-2"} aria-label="Narcisme-ladder">
      {[...LADDER].reverse().map((step) => {
        const isActive = step.rung === active;
        return (
          <li
            key={step.rung}
            aria-current={isActive ? "true" : undefined}
            className={`flex items-center gap-3 rounded-btn border px-3 ${compact ? "h-10 text-sm" : "h-12"} ${
              isActive ? "border-accent bg-accent-soft text-navy" : "border-line bg-surface text-ink"
            }`}
            style={{ marginLeft: `${(5 - step.rung) * 4}%` }}
          >
            <span
              className={`flex size-6 shrink-0 items-center justify-center rounded-md text-xs font-semibold tabular-nums ${
                isActive ? "bg-accent text-white" : "bg-section text-muted"
              }`}
            >
              {step.rung}
            </span>
            <span className={`truncate whitespace-nowrap ${isActive ? "font-semibold" : ""}`}>{step.label}</span>
            <span className={`ml-auto shrink-0 text-xs whitespace-nowrap tabular-nums ${isActive ? "font-semibold text-accent" : "hidden text-muted sm:inline"}`}>
              {isActive ? "Jouw uitslag" : step.range}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
