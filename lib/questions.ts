import type { Relation } from "./relations";
import type { CategoryId } from "./site-content";

export type Question = { id: string; category: CategoryId; text: Record<Relation, string> };

// Elke stelling heeft drie versies: partner (tegenwoordige tijd), ex (verleden
// tijd) en familie (aangepast waar een stelling alleen bij een liefdesrelatie
// past). De volgorde is belangrijk: het antwoord op vraag N is cijfer N in de
// antwoordstring. Wijzig je vragen of volgorde? Verhoog dan QUIZ_VERSION.
export const QUESTIONS: Question[] = [
  {
    id: "q1",
    category: "grootheid",
    text: {
      partner: "Mijn partner vindt dat hij/zij slimmer, beter of belangrijker is dan de meeste andere mensen.",
      ex: "Mijn ex vond dat hij/zij slimmer, beter of belangrijker was dan de meeste andere mensen.",
      familie: "Dit familielid vindt dat hij/zij slimmer, beter of belangrijker is dan de meeste andere mensen.",
    },
  },
  {
    id: "q2",
    category: "empathie",
    text: {
      partner: "Als ik verdrietig ben of het moeilijk heb, reageert mijn partner afwezig, geïrriteerd of koud.",
      ex: "Als ik verdrietig was of het moeilijk had, reageerde mijn ex afwezig, geïrriteerd of koud.",
      familie: "Als ik verdrietig ben of het moeilijk heb, reageert dit familielid afwezig, geïrriteerd of koud.",
    },
  },
  {
    id: "q3",
    category: "manipulatie",
    text: {
      partner: "Mijn partner draait dingen om, zodat ik me schuldig voel over iets wat hij/zij deed.",
      ex: "Mijn ex draaide dingen om, zodat ik me schuldig voelde over iets wat hij/zij had gedaan.",
      familie: "Dit familielid draait dingen om, zodat ik me schuldig voel over iets wat hij/zij deed.",
    },
  },
  {
    id: "q4",
    category: "controle",
    text: {
      partner: "Mijn partner wil precies weten waar ik ben en met wie, of kijkt in mijn telefoon of berichten.",
      ex: "Mijn ex wilde precies weten waar ik was en met wie, of keek in mijn telefoon of berichten.",
      familie: "Dit familielid bemoeit zich met waar ik ben, met wie ik omga of wat ik doe, ook als ik dat niet wil.",
    },
  },
  {
    id: "q5",
    category: "idealiseren",
    text: {
      partner: "In het begin overlaadde mijn partner me met aandacht, complimenten en grote beloftes.",
      ex: "In het begin overlaadde mijn ex me met aandacht, complimenten en grote beloftes.",
      familie: "Dit familielid overlaadt me met aandacht en complimenten, vooral als hij/zij iets van me nodig heeft.",
    },
  },
  {
    id: "q6",
    category: "grootheid",
    text: {
      partner: "Mijn partner verwacht een speciale behandeling en raakt geïrriteerd als die uitblijft.",
      ex: "Mijn ex verwachtte een speciale behandeling en raakte geïrriteerd als die uitbleef.",
      familie: "Dit familielid verwacht een speciale behandeling en raakt geïrriteerd als die uitblijft.",
    },
  },
  {
    id: "q7",
    category: "empathie",
    text: {
      partner: "Mijn partner doet mijn gevoelens af met opmerkingen als \"je bent veel te gevoelig\" of \"stel je niet zo aan\".",
      ex: "Mijn ex deed mijn gevoelens af met opmerkingen als \"je bent veel te gevoelig\" of \"stel je niet zo aan\".",
      familie: "Dit familielid doet mijn gevoelens af met opmerkingen als \"je bent veel te gevoelig\" of \"stel je niet zo aan\".",
    },
  },
  {
    id: "q8",
    category: "manipulatie",
    text: {
      partner: "Mijn partner ontkent dingen die hij/zij gezegd of gedaan heeft, ook als ik zeker weet dat het zo gebeurd is.",
      ex: "Mijn ex ontkende dingen die hij/zij gezegd of gedaan had, ook als ik zeker wist dat het zo gebeurd was.",
      familie: "Dit familielid ontkent dingen die hij/zij gezegd of gedaan heeft, ook als ik zeker weet dat het zo gebeurd is.",
    },
  },
  {
    id: "q9",
    category: "controle",
    text: {
      partner: "Mijn partner maakt negatieve opmerkingen over mijn vrienden of familie, waardoor ik hen minder ben gaan zien.",
      ex: "Mijn ex maakte negatieve opmerkingen over mijn vrienden of familie, waardoor ik hen minder ben gaan zien.",
      familie: "Dit familielid maakt negatieve opmerkingen over mijn partner, vrienden of andere familieleden, of zet mensen tegen elkaar op.",
    },
  },
  {
    id: "q10",
    category: "idealiseren",
    text: {
      partner: "Mijn partner kan van het ene op het andere moment omslaan van liefdevol naar kil of afwijzend.",
      ex: "Mijn ex kon van het ene op het andere moment omslaan van liefdevol naar kil of afwijzend.",
      familie: "Dit familielid kan van het ene op het andere moment omslaan van warm naar kil of afwijzend.",
    },
  },
  {
    id: "q11",
    category: "grootheid",
    text: {
      partner: "Gesprekken met mijn partner gaan uiteindelijk bijna altijd over hem/haar.",
      ex: "Gesprekken met mijn ex gingen uiteindelijk bijna altijd over hem/haar.",
      familie: "Gesprekken met dit familielid gaan uiteindelijk bijna altijd over hem/haar.",
    },
  },
  {
    id: "q12",
    category: "empathie",
    text: {
      partner: "Op momenten dat ik mijn partner echt nodig had, zoals bij ziekte of verdriet, liet hij/zij me in de steek.",
      ex: "Op momenten dat ik mijn ex echt nodig had, zoals bij ziekte of verdriet, liet hij/zij me in de steek.",
      familie: "Op momenten dat ik dit familielid echt nodig had, zoals bij ziekte of verdriet, liet hij/zij me in de steek.",
    },
  },
  {
    id: "q13",
    category: "manipulatie",
    text: {
      partner: "Sinds ik met mijn partner ben, twijfel ik vaker aan mijn eigen geheugen of oordeel.",
      ex: "Door de relatie met mijn ex ben ik vaker gaan twijfelen aan mijn eigen geheugen of oordeel.",
      familie: "Door dit familielid twijfel ik vaak aan mijn eigen geheugen of oordeel.",
    },
  },
  {
    id: "q14",
    category: "controle",
    text: {
      partner: "Mijn partner bepaalt waar ons geld naartoe gaat, of ik moet verantwoording afleggen over wat ik uitgeef.",
      ex: "Mijn ex bepaalde waar ons geld naartoe ging, of ik moest verantwoording afleggen over wat ik uitgaf.",
      familie: "Dit familielid gebruikt geld, cadeaus of hulp om invloed op mij te houden of me iets verschuldigd te laten voelen.",
    },
  },
  {
    id: "q15",
    category: "idealiseren",
    text: {
      partner: "Mijn partner kleineert of bekritiseert me, terwijl hij/zij me eerder op een voetstuk zette.",
      ex: "Mijn ex ging me kleineren of bekritiseren, terwijl hij/zij me eerder op een voetstuk zette.",
      familie: "Dit familielid zet me het ene moment op een voetstuk en kleineert of bekritiseert me het volgende moment.",
    },
  },
  {
    id: "q16",
    category: "grootheid",
    text: {
      partner: "Mijn partner reageert gekwetst of woedend op kritiek, hoe voorzichtig ik die ook breng.",
      ex: "Mijn ex reageerde gekwetst of woedend op kritiek, hoe voorzichtig ik die ook bracht.",
      familie: "Dit familielid reageert gekwetst of woedend op kritiek, hoe voorzichtig ik die ook breng.",
    },
  },
  {
    id: "q17",
    category: "empathie",
    text: {
      partner: "Als mijn partner me pijn heeft gedaan, blijven echte excuses uit of voelen ze hol.",
      ex: "Als mijn ex me pijn had gedaan, bleven echte excuses uit of voelden ze hol.",
      familie: "Als dit familielid me pijn heeft gedaan, blijven echte excuses uit of voelen ze hol.",
    },
  },
  {
    id: "q18",
    category: "manipulatie",
    text: {
      partner: "Mijn partner gebruikt schuldgevoel, dreigementen of dagenlang zwijgen om zijn/haar zin te krijgen.",
      ex: "Mijn ex gebruikte schuldgevoel, dreigementen of dagenlang zwijgen om zijn/haar zin te krijgen.",
      familie: "Dit familielid gebruikt schuldgevoel, dreigementen of dagenlang zwijgen om zijn/haar zin te krijgen.",
    },
  },
  {
    id: "q19",
    category: "controle",
    text: {
      partner: "Ik pas mijn gedrag aan om een uitbarsting of boze reactie van mijn partner te voorkomen.",
      ex: "Ik paste mijn gedrag aan om een uitbarsting of boze reactie van mijn ex te voorkomen.",
      familie: "Ik pas mijn gedrag aan om een uitbarsting of boze reactie van dit familielid te voorkomen.",
    },
  },
  {
    id: "q20",
    category: "idealiseren",
    text: {
      partner: "Na ruzie of afstand komt mijn partner terug met charme en beloftes, waarna het patroon zich herhaalt.",
      ex: "Na ruzie of een breuk kwam mijn ex terug met charme en beloftes, waarna het patroon zich herhaalde.",
      familie: "Na ruzie of afstand komt dit familielid terug met charme of mooie woorden, waarna het patroon zich herhaalt.",
    },
  },
];

export const QUESTION_COUNT = QUESTIONS.length;
