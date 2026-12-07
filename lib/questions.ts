import type { CategoryId } from "./site-content";

export type Question = { id: string; category: CategoryId; text: string };

// De volgorde is belangrijk: het antwoord op vraag N is cijfer N in de
// antwoordstring. Wijzig je vragen of volgorde? Verhoog dan QUIZ_VERSION.
// De categorieën wisselen elkaar af, zodat de quiz niet voorspelbaar voelt.
export const QUESTIONS: Question[] = [
  { id: "q1", category: "grootheid", text: "Mijn partner vindt dat hij/zij slimmer, beter of belangrijker is dan de meeste andere mensen." },
  { id: "q2", category: "empathie", text: "Als ik verdrietig ben of het moeilijk heb, reageert mijn partner afwezig, geïrriteerd of koud." },
  { id: "q3", category: "manipulatie", text: "Mijn partner draait dingen om, zodat ik me schuldig voel over iets wat hij/zij deed." },
  { id: "q4", category: "controle", text: "Mijn partner wil precies weten waar ik ben en met wie, of kijkt in mijn telefoon of berichten." },
  { id: "q5", category: "idealiseren", text: "In het begin overlaadde mijn partner me met aandacht, complimenten en grote beloftes." },

  { id: "q6", category: "grootheid", text: "Mijn partner verwacht een speciale behandeling en raakt geïrriteerd als die uitblijft." },
  { id: "q7", category: "empathie", text: "Mijn partner doet mijn gevoelens af met opmerkingen als \"je bent veel te gevoelig\" of \"stel je niet zo aan\"." },
  { id: "q8", category: "manipulatie", text: "Mijn partner ontkent dingen die hij/zij gezegd of gedaan heeft, ook als ik zeker weet dat het zo gebeurd is." },
  { id: "q9", category: "controle", text: "Mijn partner maakt negatieve opmerkingen over mijn vrienden of familie, waardoor ik hen minder ben gaan zien." },
  { id: "q10", category: "idealiseren", text: "Mijn partner kan van het ene op het andere moment omslaan van liefdevol naar kil of afwijzend." },

  { id: "q11", category: "grootheid", text: "Gesprekken gaan uiteindelijk bijna altijd over hem/haar." },
  { id: "q12", category: "empathie", text: "Op momenten dat ik mijn partner echt nodig had, zoals bij ziekte of verdriet, liet hij/zij me in de steek." },
  { id: "q13", category: "manipulatie", text: "Sinds ik met mijn partner ben, twijfel ik vaker aan mijn eigen geheugen of oordeel." },
  { id: "q14", category: "controle", text: "Mijn partner bepaalt waar ons geld naartoe gaat, of ik moet verantwoording afleggen over wat ik uitgeef." },
  { id: "q15", category: "idealiseren", text: "Mijn partner kleineert of bekritiseert me, terwijl hij/zij me eerder op een voetstuk zette." },

  { id: "q16", category: "grootheid", text: "Mijn partner reageert gekwetst of woedend op kritiek, hoe voorzichtig ik die ook breng." },
  { id: "q17", category: "empathie", text: "Als mijn partner me pijn heeft gedaan, blijven echte excuses uit of voelen ze hol." },
  { id: "q18", category: "manipulatie", text: "Mijn partner gebruikt schuldgevoel, dreigementen of dagenlang zwijgen om zijn/haar zin te krijgen." },
  { id: "q19", category: "controle", text: "Ik pas mijn gedrag aan om een uitbarsting of boze reactie van mijn partner te voorkomen." },
  { id: "q20", category: "idealiseren", text: "Na ruzie of afstand komt mijn partner terug met charme en beloftes, waarna het patroon zich herhaalt." },
];

export const QUESTION_COUNT = QUESTIONS.length;
