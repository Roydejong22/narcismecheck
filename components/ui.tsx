import { Lock } from "lucide-react";
import Link from "next/link";

// Herbruikbare componenten en klassen. Alle kleuren, radii en breedtes komen
// uit de design tokens in app/globals.css.

export const primaryButton =
  "inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-btn bg-accent px-6 py-3 text-center text-base leading-snug font-semibold text-white transition-[background-color,transform] hover:bg-accent-hover active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50 disabled:active:scale-100";

export const card = "rounded-card border border-line bg-surface";

export const inputField =
  "h-12 w-full rounded-btn border border-line bg-surface px-4 text-base text-ink transition-[border-color,box-shadow] outline-none placeholder:text-muted focus:border-accent focus:ring-3 focus:ring-accent/15";

export const checkbox = "mt-0.5 size-5 shrink-0 accent-accent";

export const textLink = "font-medium text-accent underline-offset-2 hover:underline";

export function ButtonLink({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link href={href} className={`${primaryButton} ${className}`}>
      {children}
    </Link>
  );
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="text-sm font-semibold text-accent">{children}</p>;
}

export function IdealBadge() {
  return (
    <span className="inline-flex h-6 items-center rounded-md border border-line bg-surface px-2 text-xs font-bold" aria-label="iDEAL">
      <span className="text-navy">i</span>
      <span className="text-[#CC0066]">DEAL</span>
    </span>
  );
}

/** Melding over een geblurd vlak: "dit staat in je volledige rapport". */
export function LockNote({ children }: { children: React.ReactNode }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-surface/50 p-4">
      <div className={`${card} flex max-w-xs gap-3 p-4 shadow-[0_1px_2px_rgba(16,27,54,0.05)]`}>
        <Lock className="mt-0.5 size-[18px] shrink-0 text-accent" strokeWidth={1.75} aria-hidden />
        <p className="text-sm leading-relaxed text-ink">{children}</p>
      </div>
    </div>
  );
}

/** Smalle, verticaal gecentreerde kolom die de viewport onder de header vult. */
export function ScreenColumn({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`screen-fill mx-auto flex w-full max-w-xl flex-col px-5 py-[clamp(1.5rem,5svh,3rem)] sm:px-8 ${className}`}>
      {children}
    </div>
  );
}

export function TextPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-section">
      <article className="mx-auto w-full max-w-2xl space-y-4 px-5 py-12 leading-relaxed text-ink sm:px-8 sm:py-20 [&_a]:font-medium [&_a]:text-accent [&_h2]:mt-10 [&_h2]:text-xl [&_h2]:font-semibold">
        <h1 className="text-3xl font-bold tracking-[-0.02em] sm:text-4xl">{title}</h1>
        {children}
      </article>
    </div>
  );
}
