"use client";

import { ArrowLeft, ChevronRight, Heart, HeartCrack, Users, type LucideIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ScreenColumn } from "@/components/ui";
import { QUESTIONS, QUESTION_COUNT } from "@/lib/questions";
import { RELATION_LABELS, RELATIONS, type Relation } from "@/lib/relations";
import { ANSWER_OPTIONS } from "@/lib/site-content";
import {
  emptyAnswers,
  loadAnswers,
  loadRelation,
  saveAnswers,
  saveRelation,
  type Answers,
} from "@/lib/storage";

const RELATION_ICONS: Record<Relation, LucideIcon> = { partner: Heart, ex: HeartCrack, familie: Users };

export default function Quiz() {
  const router = useRouter();
  const [answers, setAnswers] = useState<Answers | null>(null);
  // null = nog niet gekozen: dan tonen we eerst het keuzescherm.
  const [relation, setRelation] = useState<Relation | null>(null);
  const [choosing, setChoosing] = useState(false);
  const [index, setIndex] = useState(0);
  const advancing = useRef(false);

  // Voortgang herstellen na refresh: ga naar de eerste onbeantwoorde vraag.
  useEffect(() => {
    const stored = loadAnswers();
    const storedRelation = loadRelation();
    const firstOpen = stored.findIndex((a) => a === null);
    setAnswers(stored);
    setRelation(storedRelation);
    setChoosing(!storedRelation);
    setIndex(firstOpen === -1 ? QUESTION_COUNT - 1 : firstOpen);
  }, []);

  if (!answers) {
    return <ScreenColumn>{null}</ScreenColumn>;
  }

  function pickRelation(next: Relation) {
    // Andere keuze dan eerder? Dan passen de stellingen niet meer: begin opnieuw.
    if (relation && next !== relation) {
      const fresh = emptyAnswers();
      setAnswers(fresh);
      saveAnswers(fresh);
      setIndex(0);
    }
    setRelation(next);
    saveRelation(next);
    setChoosing(false);
  }

  if (choosing || !relation) {
    return <RelationChoice current={relation} onPick={pickRelation} onBack={() => router.push("/")} />;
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
    if (index === 0) setChoosing(true);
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
          <p className="rounded-card bg-accent-soft px-4 py-2.5 text-sm leading-snug text-navy">
            {RELATION_LABELS[relation].quizTip}
          </p>
        )}
        <h1
          key={question.id}
          className="text-[clamp(1.375rem,min(6vw,3.6svh),2rem)] leading-snug font-bold tracking-[-0.02em]"
        >
          {question.text[relation]}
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

function RelationChoice({
  current,
  onPick,
  onBack,
}: {
  current: Relation | null;
  onPick: (relation: Relation) => void;
  onBack: () => void;
}) {
  return (
    <ScreenColumn className="gap-[clamp(1.25rem,4svh,2.5rem)] !pt-[clamp(0.5rem,2svh,1.5rem)]">
      <div className="flex h-8 items-center text-sm text-muted">
        <button
          type="button"
          onClick={onBack}
          className="-ml-2 inline-flex h-8 items-center gap-1.5 rounded-lg px-2 font-medium transition-colors hover:bg-section hover:text-navy"
        >
          <ArrowLeft className="size-4" strokeWidth={1.75} aria-hidden />
          Terug
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-center gap-3 sm:flex-none sm:pt-[8svh]">
        <h1 className="text-[clamp(1.5rem,min(6.5vw,4svh),2.25rem)] leading-tight font-bold tracking-[-0.02em]">
          Over wie gaat het?
        </h1>
        <p className="leading-relaxed text-muted">
          De stellingen en je rapport passen zich aan op je keuze. We vragen nooit naar een naam.
        </p>
      </div>

      <div className="grid gap-2" role="radiogroup" aria-label="Over wie gaat het?">
        {RELATIONS.map((r) => {
          const Icon = RELATION_ICONS[r];
          const selected = current === r;
          return (
            <button
              key={r}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onPick(r)}
              className={`flex min-h-[clamp(3.5rem,8.5svh,4.5rem)] w-full items-center gap-3 rounded-btn border px-4 py-3 text-left transition-[background-color,border-color,transform] active:scale-[0.98] ${
                selected ? "border-accent bg-accent-soft" : "border-line bg-surface hover:border-accent/40 hover:bg-section"
              }`}
            >
              <Icon className="size-5 shrink-0 text-accent" strokeWidth={1.75} aria-hidden />
              <span className="flex-1">
                <span className="block text-base font-semibold text-navy">{RELATION_LABELS[r].option}</span>
                <span className="block text-sm text-muted">{RELATION_LABELS[r].hint}</span>
              </span>
              <ChevronRight className="size-4 shrink-0 text-muted" strokeWidth={1.75} aria-hidden />
            </button>
          );
        })}
      </div>
    </ScreenColumn>
  );
}
