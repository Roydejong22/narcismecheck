"use client";

import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ScreenColumn } from "@/components/ui";
import { QUESTIONS, QUESTION_COUNT } from "@/lib/questions";
import { ANSWER_OPTIONS } from "@/lib/site-content";
import { loadAnswers, saveAnswers, type Answers } from "@/lib/storage";

export default function Quiz() {
  const router = useRouter();
  const [answers, setAnswers] = useState<Answers | null>(null);
  const [index, setIndex] = useState(0);
  const advancing = useRef(false);

  // Voortgang herstellen na refresh: ga naar de eerste onbeantwoorde vraag.
  useEffect(() => {
    const stored = loadAnswers();
    const firstOpen = stored.findIndex((a) => a === null);
    setAnswers(stored);
    setIndex(firstOpen === -1 ? QUESTION_COUNT - 1 : firstOpen);
  }, []);

  if (!answers) {
    return <ScreenColumn>{null}</ScreenColumn>;
  }

  const question = QUESTIONS[index];
  const answeredCount = answers.filter((a) => a !== null).length;
  const progress = answeredCount / QUESTION_COUNT;

  function choose(value: number) {
    if (advancing.current || !answers) return;
    advancing.current = true;
    const next = [...answers];
    next[index] = value;
    setAnswers(next);
    saveAnswers(next);

    // Korte pauze zodat de gekozen knop zichtbaar oplicht.
    setTimeout(() => {
      advancing.current = false;
      const firstOpen = next.findIndex((a) => a === null);
      if (index < QUESTION_COUNT - 1) {
        setIndex(index + 1);
      } else if (firstOpen !== -1) {
        setIndex(firstOpen);
      } else {
        router.push("/resultaat-email");
      }
    }, 220);
  }

  function back() {
    if (index === 0) router.push("/");
    else setIndex(index - 1);
  }

  return (
    // Voortgang boven, stelling in het midden, antwoorden onderaan, binnen één scherm.
    <ScreenColumn className="gap-[clamp(1.25rem,4svh,2.5rem)] !pt-[clamp(0.5rem,2svh,1.5rem)]">
      <div className="space-y-2">
        <div className="flex h-8 items-center justify-between text-sm text-muted">
          <button
            type="button"
            onClick={back}
            className="-ml-2 inline-flex h-8 items-center gap-1.5 rounded-lg px-2 font-medium transition-colors hover:bg-section hover:text-navy"
          >
            <ArrowLeft className="size-4" strokeWidth={1.75} aria-hidden />
            Terug
          </button>
          <span className="font-medium tabular-nums">
            Vraag {index + 1} van {QUESTION_COUNT}
          </span>
        </div>
        <div
          className="h-1.5 overflow-hidden rounded-full bg-line"
          role="progressbar"
          aria-valuenow={Math.round(progress * 100)}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Voortgang"
        >
          <div
            className="h-full origin-left rounded-full bg-accent transition-transform duration-300"
            style={{ transform: `scaleX(${progress})` }}
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-center gap-4">
        {index === 0 && (
          <p className="rounded-card bg-accent-soft px-4 py-3 text-sm leading-relaxed text-navy">
            Denk bij elke stelling aan je (ex-)partner. Gaat het om een ex? Beantwoord de vragen dan over de periode
            waarin jullie samen waren.
          </p>
        )}
        <h1
          key={question.id}
          className="text-[clamp(1.375rem,min(6vw,3.6svh),2rem)] leading-snug font-bold tracking-[-0.02em]"
        >
          {question.text}
        </h1>
      </div>

      <div className="grid gap-2" role="radiogroup" aria-label="Kies je antwoord">
        {ANSWER_OPTIONS.map((opt) => {
          const selected = answers[index] === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => choose(opt.value)}
              className={`h-[clamp(2.75rem,6.6svh,3.5rem)] w-full rounded-btn border px-4 text-left text-base font-medium transition-[background-color,border-color,color,transform] active:scale-[0.98] ${
                selected
                  ? "border-accent bg-accent-soft text-navy"
                  : "border-line bg-surface text-ink hover:border-accent/40 hover:bg-section"
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </ScreenColumn>
  );
}
