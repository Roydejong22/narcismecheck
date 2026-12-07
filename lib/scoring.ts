import { QUESTIONS, QUESTION_COUNT } from "./questions";
import type { Relation } from "./relations";
import { CATEGORIES, type CategoryId, type Rung } from "./site-content";

const MAX_PER_QUESTION = 4;
const ANSWERS_PATTERN = new RegExp(`^[0-4]{${QUESTION_COUNT}}$`);

export function isValidAnswerString(value: unknown): value is string {
  return typeof value === "string" && ANSWERS_PATTERN.test(value);
}

export function parseAnswers(answers: string): number[] {
  if (!isValidAnswerString(answers)) throw new Error("Ongeldige antwoordstring");
  return answers.split("").map(Number);
}

export function percentToRung(percent: number): Rung {
  if (percent <= 20) return 1;
  if (percent <= 40) return 2;
  if (percent <= 60) return 3;
  if (percent <= 80) return 4;
  return 5;
}

export type CategoryScore = { id: CategoryId; percent: number };

export type RedFlag = { id: string; category: CategoryId; text: string; answer: number };

export type ScoreResult = {
  relation: Relation; // over wie de check ging
  total: number; // 0–80
  percent: number; // 0–100
  rung: Rung;
  categories: CategoryScore[]; // in vaste volgorde, zie CATEGORIES
  topCategory: CategoryId;
  redFlags: RedFlag[]; // "Vaak" (3) of "Altijd" (4), met de stelling zoals de bezoeker hem zag
};

export function scoreAnswers(answers: string, relation: Relation = "partner"): ScoreResult {
  const values = parseAnswers(answers);
  const total = values.reduce((sum, v) => sum + v, 0);
  const percent = Math.round((total / (QUESTION_COUNT * MAX_PER_QUESTION)) * 100);

  const categories = CATEGORIES.map(({ id }) => {
    const indexes = QUESTIONS.flatMap((q, i) => (q.category === id ? [i] : []));
    const sum = indexes.reduce((s, i) => s + values[i], 0);
    return { id, percent: Math.round((sum / (indexes.length * MAX_PER_QUESTION)) * 100) };
  });

  // Bij gelijke score wint de eerste categorie in de lijst.
  const topCategory = categories.reduce((best, c) => (c.percent > best.percent ? c : best)).id;

  const redFlags = QUESTIONS.map((q, i) => ({ id: q.id, category: q.category, text: q.text[relation], answer: values[i] })).filter(
    (q) => q.answer >= 3,
  );

  return { relation, total, percent, rung: percentToRung(percent), categories, topCategory, redFlags };
}
