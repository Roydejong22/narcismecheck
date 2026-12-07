"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { checkbox, Eyebrow, inputField, primaryButton, ScreenColumn, textLink } from "@/components/ui";
import { loadAnswerString, loadEmail, saveEmail } from "@/lib/storage";

export default function EmailForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!loadAnswerString()) {
      router.replace("/quiz");
      return;
    }
    const stored = loadEmail();
    if (stored) setEmail(stored);
  }, [router]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.status === 400) {
        const data = await res.json();
        setError(data.error ?? "Vul een geldig e-mailadres in.");
        setLoading(false);
        return;
      }
    } catch {
      // Netwerkfout bij opslaan: geen reden om de bezoeker te blokkeren.
    }
    saveEmail(email.trim());
    router.push("/resultaat");
  }

  return (
    <ScreenColumn className="justify-center">
      <form onSubmit={submit} className="flex flex-col gap-[clamp(1.25rem,3.6svh,2rem)]">
        <div className="space-y-3">
          <Eyebrow>Alle 20 vragen beantwoord</Eyebrow>
          <h1 className="text-[clamp(1.875rem,min(8vw,5svh),2.5rem)] leading-tight font-bold tracking-[-0.02em]">
            Je resultaat staat klaar.
          </h1>
          <p className="text-lg leading-relaxed font-medium text-muted">Waar mogen we het naartoe sturen?</p>
        </div>

        <div className="space-y-2">
          <label htmlFor="email" className="block text-sm font-semibold text-navy">
            Je e-mailadres
          </label>
          <input
            id="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="naam@voorbeeld.nl"
            className={inputField}
          />
        </div>

        <label className="flex items-start gap-3 text-sm leading-relaxed text-ink">
          <input type="checkbox" required checked={consent} onChange={(e) => setConsent(e.target.checked)} className={checkbox} />
          <span>
            Ik ga akkoord met de{" "}
            <Link href="/privacy" target="_blank" className={textLink}>
              privacyverklaring
            </Link>{" "}
            en ontvang mijn resultaat en af en toe tips per e-mail. Afmelden kan altijd.
          </span>
        </label>

        {error && <p className="text-sm font-medium text-red-600">{error}</p>}

        <div className="space-y-3">
          <button type="submit" disabled={!consent || loading} className={primaryButton}>
            {loading ? "Even geduld…" : "Bekijk mijn resultaat"}
          </button>
          <p className="text-center text-xs text-muted">We delen je e-mailadres nooit met anderen.</p>
        </div>
      </form>
    </ScreenColumn>
  );
}
