// Over wie gaat de check? De bezoeker kiest dit aan het begin van de quiz.
// De stellingen (lib/questions.ts) en een deel van de rapportteksten
// (lib/report-content.ts) passen zich hierop aan.

export const RELATIONS = ["partner", "ex", "familie"] as const;
export type Relation = (typeof RELATIONS)[number];

/** Partner en ex delen de teksten over relaties, familie heeft eigen teksten. */
export type RelationContext = "relatie" | "familie";

export function isRelation(value: unknown): value is Relation {
  return typeof value === "string" && (RELATIONS as readonly string[]).includes(value);
}

export function relationContext(relation: Relation): RelationContext {
  return relation === "familie" ? "familie" : "relatie";
}

export const RELATION_LABELS: Record<
  Relation,
  {
    /** Op de knop in het keuzescherm */
    option: string;
    /** Kleine toelichting onder de knop */
    hint: string;
    /** In een zin: "Op welke trede staat ___?" */
    subject: string;
    /** Tip boven de eerste stelling */
    quizTip: string;
  }
> = {
  partner: {
    option: "Mijn partner",
    hint: "Iemand met wie je nu een relatie hebt",
    subject: "je partner",
    quizTip: "Denk bij elke stelling aan hoe je partner zich meestal gedraagt.",
  },
  ex: {
    option: "Mijn ex-partner",
    hint: "Iemand met wie je een relatie had",
    subject: "je ex",
    quizTip: "Denk aan je ex en de periode waarin jullie samen waren.",
  },
  familie: {
    option: "Een familielid",
    hint: "Bijvoorbeeld een ouder, broer, zus of schoonfamilie",
    subject: "dit familielid",
    quizTip: "Denk bij elke stelling aan één familielid, bijvoorbeeld een ouder.",
  },
};
