import { Check } from "lucide-react";
import ReportPreview from "@/components/ReportPreview";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { SOCIAL_PROOF } from "@/lib/site-content";

const bullets = [
  "Of het gedrag van je partner, ex of familielid past bij narcistische patronen",
  "Op welke trede van de narcisme-ladder die persoon ongeveer staat",
  "Welk patroon het sterkst naar voren komt, van gaslighting tot het hot-cold patroon",
];

export default function Home() {
  return (
    <>
      {/* Hero: vult de eerste viewport. Kop, tekst, bullets en CTA staan altijd
          boven de vouw; de visual volgt op mobiel pas na de CTA. */}
      <section className="screen-fill mx-auto grid w-full max-w-site items-center gap-x-16 gap-y-10 px-5 pt-[clamp(1rem,4svh,2.5rem)] pb-[clamp(2rem,6svh,4rem)] sm:px-8 lg:grid-cols-[1.05fr_1fr]">
        <div className="flex flex-col gap-[clamp(1rem,3svh,2rem)]">
          <div className="space-y-[clamp(0.5rem,1.6svh,1rem)]">
            <Eyebrow>Anoniem · 20 vragen</Eyebrow>
            <h1 className="text-[clamp(1.75rem,min(7.6vw,5.4svh),3.5rem)] leading-[1.08] text-balance font-bold tracking-[-0.03em]">
              Ligt het aan mij, of is mijn (ex-)partner een narcist?
            </h1>
            <p className="text-[clamp(1.0625rem,2.4svh,1.25rem)] leading-relaxed font-medium text-muted">
              Ook als het om een familielid gaat. Doe de check in 3 minuten.
            </p>
          </div>

          <ul className="space-y-[clamp(0.5rem,1.4svh,0.875rem)]">
            {bullets.map((b) => (
              <li key={b} className="flex gap-3 text-[15px] leading-snug text-ink sm:text-base">
                <span className="mt-px flex size-5 shrink-0 items-center justify-center rounded-full bg-accent-soft">
                  <Check className="size-3.5 text-accent" strokeWidth={2.5} aria-hidden />
                </span>
                <span>{b}</span>
              </li>
            ))}
          </ul>

          <div className="space-y-3 sm:max-w-sm">
            <ButtonLink href="/quiz">Start de check</ButtonLink>
            <p className="text-center text-sm text-muted sm:text-left">{SOCIAL_PROOF}</p>
          </div>
        </div>

        <div className="mx-auto w-full max-w-md lg:max-w-none">
          <ReportPreview />
        </div>
      </section>

      <section className="border-t border-line bg-section">
        <div className="mx-auto grid max-w-site gap-4 px-5 py-[clamp(3rem,10svh,6rem)] sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <h2 className="text-2xl font-bold tracking-[-0.02em] sm:text-3xl">Je gevoel serieus nemen</h2>
          <p className="leading-relaxed text-ink">
            Twijfel je vaak aan jezelf na een ruzie? Loop je op eieren? Je bent niet de enige. Deze check helpt je om
            patronen te herkennen en zet je ervaringen op een rij. We vragen nooit naar de naam van je partner, ex of familielid.
          </p>
        </div>
      </section>
    </>
  );
}
