import { QUESTION_COUNT } from "./questions";
import { isValidAnswerString } from "./scoring";

// Alleen antwoorden (cijfers) en het e-mailadres van de bezoeker.
// Nooit namen of andere gegevens over de partner.
const ANSWERS_KEY = "nc_answers_v1";
const EMAIL_KEY = "nc_email";

export type Answers = (number | null)[];

export function emptyAnswers(): Answers {
  return Array.from({ length: QUESTION_COUNT }, () => null);
}

export function loadAnswers(): Answers {
  try {
    const raw = localStorage.getItem(ANSWERS_KEY);
    if (!raw) return emptyAnswers();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length !== QUESTION_COUNT) return emptyAnswers();
    return parsed.map((v) => (Number.isInteger(v) && v >= 0 && v <= 4 ? v : null));
  } catch {
    return emptyAnswers();
  }
}

export function saveAnswers(answers: Answers) {
  try {
    localStorage.setItem(ANSWERS_KEY, JSON.stringify(answers));
  } catch {
    // private mode of vol: dan werkt de quiz gewoon zonder opslag
  }
}

/** Geeft de compacte string ("31425...") terug, of null als de quiz niet af is. */
export function loadAnswerString(): string | null {
  const answers = loadAnswers();
  const str = answers.map((v) => (v === null ? "x" : String(v))).join("");
  return isValidAnswerString(str) ? str : null;
}

export function loadEmail(): string | null {
  try {
    return localStorage.getItem(EMAIL_KEY);
  } catch {
    return null;
  }
}

export function saveEmail(email: string) {
  try {
    localStorage.setItem(EMAIL_KEY, email);
  } catch {}
}

export function clearAll() {
  try {
    localStorage.removeItem(ANSWERS_KEY);
    localStorage.removeItem(EMAIL_KEY);
  } catch {}
}
