// Korte teksten die zowel op de website als in het rapport gebruikt worden.
// DISCLAIMER staat alleen op /voorwaarden.
// Langere rapportteksten staan in /lib/report-content.ts.

export const SITE_NAME = "narcismecheck.nl";

// Bedrijfsgegevens (footer en contactpagina)
export const COMPANY = {
  name: "Elvyn",
  kvk: "42225012",
  address: "R. Ritzemastraat 11b",
};
export const PRICE_LABEL = "€9,95";
export const PRICE_CENTS = 995;
export const QUIZ_VERSION = "2"; // 2: keuze partner / ex / familielid

export const DISCLAIMER =
  "Deze check is gebaseerd op jouw eigen waarnemingen en is geen medische of psychologische diagnose. Alleen een bevoegde professional kan een persoonlijkheidsstoornis vaststellen. Het rapport helpt je patronen te herkennen en je gevoel serieus te nemen.";

// LET OP: vervang dit door een echt, controleerbaar cijfer. Een verzonnen
// aantal is misleidende reclame.
export const SOCIAL_PROOF = "Al duizenden mensen in Nederland en België deden de check.";

export type CategoryId =
  | "grootheid"
  | "empathie"
  | "manipulatie"
  | "controle"
  | "idealiseren";

export const CATEGORIES: { id: CategoryId; name: string }[] = [
  { id: "grootheid", name: "Grootheid & behoefte aan bewondering" },
  { id: "empathie", name: "Gebrek aan empathie" },
  { id: "manipulatie", name: "Manipulatie & gaslighting" },
  { id: "controle", name: "Controle & isolatie" },
  { id: "idealiseren", name: "Idealiseren & devalueren (het hot-cold patroon)" },
];

export const CATEGORY_NAME: Record<CategoryId, string> = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c.name]),
) as Record<CategoryId, string>;

export type Rung = 1 | 2 | 3 | 4 | 5;

export const LADDER: { rung: Rung; label: string; range: string }[] = [
  { rung: 1, label: "Weinig signalen", range: "0–20%" },
  { rung: 2, label: "Enkele signalen", range: "21–40%" },
  { rung: 3, label: "Duidelijke signalen", range: "41–60%" },
  { rung: 4, label: "Sterke signalen", range: "61–80%" },
  { rung: 5, label: "Zeer sterke signalen", range: "81–100%" },
];

export const ANSWER_OPTIONS = [
  { value: 0, label: "Nooit" },
  { value: 1, label: "Zelden" },
  { value: 2, label: "Soms" },
  { value: 3, label: "Vaak" },
  { value: 4, label: "Altijd" },
] as const;
