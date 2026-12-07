// =====================================================================
// ALLE TEKSTEN VAN HET NARCISME RAPPORT (bedankpagina, e-mail en PDF)
// Pas hier gerust teksten aan. De namen van categorieën en treden en de
// disclaimer staan in /lib/site-content.ts, omdat de website die ook toont.
//
// Teksten die afhangen van over wie de check ging (partner, ex of
// familielid) staan per relatie. Gebruik getReportCopy(relation) om de
// juiste set op te halen.
// =====================================================================

import type { Relation } from "./relations";
import type { CategoryId, Rung } from "./site-content";

export const REPORT_SUBJECT = "Jouw Narcisme Rapport van narcismecheck.nl";

export const REPORT_PREVIEW =
  "Je volledige uitslag: je score op de narcisme-ladder, uitleg per categorie en wat je nu kunt doen.";

// PDF-bijlage bij de mail
export const REPORT_PDF_FILENAME = "Narcisme-Rapport.pdf";
export const REPORT_PDF_NOTE =
  "Je rapport zit ook als PDF in de bijlage van deze mail, zodat je het kunt bewaren of later rustig teruglezen.";

// Vaste koppen
export const TOTAL_SCORE_TITLE = "Jouw totaalscore";
export const CATEGORIES_TITLE = "Jouw score per categorie";
export const CATEGORIES_INTRO =
  "Narcistisch gedrag uit zich op verschillende manieren. Hieronder zie je per thema hoe sterk het in jouw antwoorden naar voren komt.";
export const RED_FLAGS_TITLE = "Jouw rode vlaggen";
export const RED_FLAGS_INTRO =
  "Dit zijn de stellingen waarop je \"Vaak\" of \"Altijd\" antwoordde. Juist deze gedragingen verdienen extra aandacht, omdat ze structureel lijken.";
export const RUNG_MEANING_TITLE = "Wat betekent dit?";
export const NEXT_STEPS_TITLE = "Praktische vervolgstappen";

export const HELP = {
  title: "Hulp nodig?",
  text: "Maak je je zorgen om je veiligheid of wil je anoniem advies? Je kunt altijd terecht bij:",
  lines: [
    "Veilig Thuis: 0800-2000 (gratis, 24/7). Ook voor advies als je twijfelt.",
    "Bij acuut gevaar: bel 112.",
  ],
};

// ---------------------------------------------------------------------
// Teksten per relatie
// ---------------------------------------------------------------------

type CategoryCopy = { explanation: string; inPractice: string };
type Step = { title: string; text: string };

export type ReportCopy = {
  intro: { greeting: string; paragraphs: string[] };
  totalScoreText: string;
  /** Kopje voor het voorbeeld per categorie, bijv. "In een relatie:" */
  inPracticeLabel: string;
  categories: Record<CategoryId, CategoryCopy>;
  redFlagExplanations: Record<string, string>;
  redFlagsNone: string;
  rungMeaning: Record<Rung, string[]>;
  nextSteps: Step[];
  closing: string[];
};

const SIGN_OFF = ["Hartelijke groet,", "Het team van narcismecheck.nl"];

const DIARY_STEP: Step = {
  title: "Houd een dagboek bij",
  text: "Schrijf op wat er gebeurt, wanneer, wat er gezegd werd en hoe je je voelde. Dat helpt tegen twijfel aan je eigen geheugen en geeft je overzicht. Bewaar het op een plek waar alleen jij bij kunt.",
};

const EXPLANATIONS: Record<CategoryId, string> = {
  grootheid:
    "Een opgeblazen zelfbeeld en een grote behoefte aan bewondering. Achter de zelfverzekerde buitenkant zit vaak een kwetsbaar gevoel van eigenwaarde dat steeds bevestiging nodig heeft.",
  empathie:
    "Moeite met (of weinig interesse in) het aanvoelen van wat een ander voelt. Soms is er best begrip, maar vooral als het de ander iets oplevert.",
  manipulatie:
    "Het sturen van jouw gedachten en gevoelens om controle te houden. Bij gaslighting ga je twijfelen aan je eigen waarneming, geheugen of verstand.",
  controle:
    "Het beperken van jouw vrijheid en je netwerk, soms openlijk, vaak heel geleidelijk. Isolatie maakt je afhankelijker en minder geneigd om hulp te zoeken.",
  idealiseren:
    "Een terugkerende cyclus van op een voetstuk zetten, afwaarderen en weer terugwinnen. Deze wisseling tussen warm en koud maakt het contact verwarrend en moeilijk los te laten.",
};

// Korte uitleg per stelling (gekoppeld aan de vraag-id uit /lib/questions.ts).
// Deze set geldt voor partner en ex; familie wijkt af waar nodig.
const RED_FLAGS_RELATIE: Record<string, string> = {
  q1: "Een sterk superioriteitsgevoel maakt een gelijkwaardige relatie lastig: jouw mening en behoeften tellen dan minder.",
  q2: "Kilte op momenten van verdriet is een kernsignaal van gebrek aan empathie. Je hoort steun te krijgen, geen afwijzing.",
  q3: "Dit heet schuldomkering. Daardoor komt de verantwoordelijkheid steeds bij jou te liggen in plaats van bij de ander.",
  q4: "Controle via je telefoon of verblijfplaats tast je privacy en vrijheid aan, ook als het wordt gebracht als 'bezorgdheid'.",
  q5: "Overweldigende aandacht in het begin (love bombing) kan een manier zijn om snel een sterke band en afhankelijkheid te creëren.",
  q6: "Een gevoel van recht op een speciale behandeling betekent vaak dat de relatie draait om wat de ander krijgt, niet om geven en nemen.",
  q7: "Wie je gevoelens steeds wegzet als overdreven, leert je om ze niet meer te vertrouwen. Je gevoelens zijn geldig.",
  q8: "Stelselmatig ontkennen wat er gebeurd is, is een vorm van gaslighting. Het ondermijnt je vertrouwen in je eigen geheugen.",
  q9: "Negatief praten over je naasten kan je langzaam isoleren, waardoor de ander steeds meer het middelpunt van je wereld wordt.",
  q10: "Plotselinge omslagen houden je alert en onzeker. Je gaat je gedrag aanpassen om de 'goede' kant terug te krijgen.",
  q11: "Als er structureel geen ruimte is voor jouw verhaal, raak je jezelf in de relatie kwijt.",
  q12: "In de steek gelaten worden juist wanneer je het zwaar hebt, laat diepe sporen na en zegt veel over de gelijkwaardigheid in de relatie.",
  q13: "Twijfel aan je eigen geheugen of oordeel is een veelvoorkomend gevolg van langdurige manipulatie. Dat ligt niet aan jou.",
  q14: "Financiële controle beperkt je vrijheid en maakt het moeilijker om zelfstandige keuzes te maken.",
  q15: "Van voetstuk naar kritiek: dit is de kern van het devalueren. Het kan je zelfbeeld flink aantasten.",
  q16: "Extreme reacties op milde kritiek wijzen op een kwetsbaar zelfbeeld en maken eerlijke gesprekken bijna onmogelijk.",
  q17: "Zonder echte spijt en herstel blijven pijnlijke situaties zich herhalen.",
  q18: "Schuld, dreigen en zwijgen (de 'silent treatment') zijn drukmiddelen die je klein en meegaand houden.",
  q19: "Op eieren lopen betekent dat je je niet veilig voelt om jezelf te zijn. Neem dat gevoel serieus.",
  q20: "Deze cyclus van afstoten en terugwinnen maakt het extra moeilijk om los te komen. Het is een patroon, geen toeval.",
};

const RED_FLAGS_FAMILIE: Record<string, string> = {
  ...RED_FLAGS_RELATIE,
  q1: "Een sterk superioriteitsgevoel maakt een gelijkwaardige band lastig: jouw mening en behoeften tellen dan minder.",
  q4: "Bemoeienis met waar je bent en met wie je omgaat tast je zelfstandigheid aan, ook als het wordt gebracht als 'bezorgdheid'.",
  q5: "Aandacht die vooral komt als er iets van jou nodig is, voelt warm maar is voorwaardelijk. Het houdt je betrokken en meegaand.",
  q6: "Een gevoel van recht op een speciale behandeling betekent vaak dat alles draait om wat dit familielid krijgt, niet om geven en nemen.",
  q9: "Mensen tegen elkaar opzetten (ook wel 'triangulatie') verdeelt een familie en maakt het moeilijker om steun bij elkaar te vinden.",
  q11: "Als er structureel geen ruimte is voor jouw verhaal, raak je jezelf in het contact kwijt.",
  q12: "In de steek gelaten worden juist wanneer je het zwaar hebt, laat diepe sporen na. Zeker van iemand van wie je steun zou mogen verwachten.",
  q14: "Geld, cadeaus of hulp met voorwaarden creëren een schuldgevoel. Zo blijft er invloed op je keuzes, ook als je volwassen bent.",
};

const RUNG_HELP =
  "Je hoeft dit niet alleen te dragen. Overweeg om met een huisarts, psycholoog of hulpverlener te praten. Zij kunnen je helpen om te begrijpen wat er gebeurt en om je eigen grenzen weer te voelen.";

const COPY: Record<Relation, ReportCopy> = {
  partner: {
    intro: {
      greeting: "Hoi,",
      paragraphs: [
        "Fijn dat je de tijd hebt genomen om de check in te vullen. Dat je hier bent, zegt al iets: er is iets in je relatie dat je bezighoudt, en dat gevoel verdient aandacht.",
        "In dit rapport lees je hoe de antwoorden die je gaf over je partner zich verhouden tot patronen die vaak voorkomen bij narcistisch gedrag. Neem er rustig de tijd voor. Er is geen goed of fout, en je hoeft niets meteen te beslissen.",
      ],
    },
    totalScoreText:
      "Je totaalscore laat zien hoe vaak je de beschreven gedragingen herkent bij je partner. Hoe hoger de score, hoe meer en hoe vaker je deze signalen ziet.",
    inPracticeLabel: "In een relatie:",
    categories: {
      grootheid: {
        explanation: EXPLANATIONS.grootheid,
        inPractice:
          "Jouw rol wordt het publiek. Gesprekken draaien om je partner, jouw successen worden klein gemaakt of overschaduwd, en kritiek, hoe voorzichtig ook, leidt tot boosheid of gekwetstheid.",
      },
      empathie: {
        explanation: EXPLANATIONS.empathie,
        inPractice:
          "Je voelt je alleen, juist op momenten dat je steun nodig hebt. Je verdriet wordt weggewuifd, je krijgt te horen dat je overdrijft, en echte excuses blijven uit.",
      },
      manipulatie: {
        explanation: EXPLANATIONS.manipulatie,
        inPractice:
          "Na een gesprek weet je niet meer wat er nou eigenlijk gebeurd is. Je biedt excuses aan voor dingen die jij niet deed, en je voelt je steeds onzekerder over je eigen oordeel.",
      },
      controle: {
        explanation: EXPLANATIONS.controle,
        inPractice:
          "Je ziet vrienden en familie minder, je legt verantwoording af over waar je bent of wat je uitgeeft, en je loopt op eieren om een uitbarsting te voorkomen.",
      },
      idealiseren: {
        explanation: EXPLANATIONS.idealiseren,
        inPractice:
          "Het begin voelde als een sprookje. Daarna kwamen kritiek, kilte of afwijzing, en telkens als je wilt vertrekken komt de charmante kant terug. Je blijft hopen op de persoon van het begin.",
      },
    },
    redFlagExplanations: RED_FLAGS_RELATIE,
    redFlagsNone:
      "Je hebt bij geen enkele stelling \"Vaak\" of \"Altijd\" geantwoord. Dat is een goed teken. Blijf wel letten op hoe je je voelt in de relatie: dat is altijd het belangrijkste kompas.",
    rungMeaning: {
      1: [
        "Je herkent weinig van de gedragingen die bij narcisme horen. Op basis van jouw antwoorden lijkt er geen sprake van een structureel narcistisch patroon.",
        "Dat betekent niet dat alles vanzelf goed gaat: elke relatie kent moeilijke momenten. Blijft er toch iets knagen? Neem dat gevoel serieus en bespreek het, met je partner of met iemand die je vertrouwt.",
      ],
      2: [
        "Je herkent enkele signalen, maar ze komen niet vaak of niet in alle categorieën voor. Veel mensen vertonen af en toe zulk gedrag, zeker onder stress.",
        "Het is goed om alert te blijven. Let op of deze momenten vaker voorkomen of erger worden, en of je partner bereid is om naar zijn of haar eigen gedrag te kijken als je het benoemt.",
      ],
      3: [
        "Je herkent duidelijke signalen van narcistisch gedrag. Deze patronen komen regelmatig terug en hebben waarschijnlijk invloed op hoe jij je voelt in de relatie.",
        "Het kan helpen om voor jezelf op een rij te zetten wat er gebeurt en hoe je je daarbij voelt. Praat erover met iemand buiten de relatie. Een frisse blik helpt je om helderder te zien wat jij nodig hebt.",
      ],
      4: [
        "Je herkent sterke signalen van narcistisch gedrag, in meerdere categorieën en met grote regelmaat. Een relatie met zulke patronen kan veel van je vragen: van je zelfvertrouwen, je energie en je contact met anderen.",
        RUNG_HELP,
      ],
      5: [
        "Je herkent zeer sterke signalen van narcistisch gedrag. Bijna alle beschreven gedragingen komen vaak of altijd voor. Dat is zwaar, en het is begrijpelijk als je je uitgeput, verward of onzeker voelt.",
        "Zorg goed voor jezelf en zoek steun, bij voorkeur professionele hulp. Voel je je niet veilig, ben je bang voor je partner of word je bedreigd? Neem dan contact op met Veilig Thuis (0800-2000). Bij acuut gevaar bel je altijd 112.",
      ],
    },
    nextSteps: [
      {
        title: "Stel grenzen, en houd ze vast",
        text: "Bepaal voor jezelf wat je wel en niet accepteert, en verwoord dat kort en rustig. Je hoeft je grenzen niet uitgebreid te verdedigen. Let op hoe je partner reageert: respect voor je grenzen is een belangrijke graadmeter.",
      },
      DIARY_STEP,
      {
        title: "Praat met iemand die je vertrouwt",
        text: "Een vriend(in), familielid, je huisarts of een psycholoog. Hardop vertellen wat je meemaakt doorbreekt het isolement en helpt je om de situatie scherper te zien.",
      },
    ],
    closing: [
      "Wat je ook besluit: jouw gevoel telt. Je verdient een relatie waarin je je veilig, gezien en gewaardeerd voelt.",
      ...SIGN_OFF,
    ],
  },

  ex: {
    intro: {
      greeting: "Hoi,",
      paragraphs: [
        "Fijn dat je de tijd hebt genomen om de check in te vullen. Dat je hier bent, zegt al iets: de relatie met je ex houdt je nog bezig, en dat gevoel verdient aandacht.",
        "In dit rapport lees je hoe de antwoorden die je gaf over je ex zich verhouden tot patronen die vaak voorkomen bij narcistisch gedrag. Dat kan helpen om achteraf te begrijpen wat er gebeurde. Neem er rustig de tijd voor. Er is geen goed of fout.",
      ],
    },
    totalScoreText:
      "Je totaalscore laat zien hoe vaak je de beschreven gedragingen herkende bij je ex. Hoe hoger de score, hoe meer en hoe vaker deze signalen er waren.",
    inPracticeLabel: "In de relatie:",
    categories: {
      grootheid: {
        explanation: EXPLANATIONS.grootheid,
        inPractice:
          "Jouw rol was die van publiek. Gesprekken draaiden om je ex, jouw successen werden klein gemaakt of overschaduwd, en kritiek, hoe voorzichtig ook, leidde tot boosheid of gekwetstheid.",
      },
      empathie: {
        explanation: EXPLANATIONS.empathie,
        inPractice:
          "Je voelde je alleen, juist op momenten dat je steun nodig had. Je verdriet werd weggewuifd, je kreeg te horen dat je overdreef, en echte excuses bleven uit.",
      },
      manipulatie: {
        explanation: EXPLANATIONS.manipulatie,
        inPractice:
          "Na een gesprek wist je niet meer wat er nou eigenlijk gebeurd was. Je bood excuses aan voor dingen die jij niet deed. Die onzekerheid over je eigen oordeel kan nog lang nadat de relatie voorbij is blijven hangen.",
      },
      controle: {
        explanation: EXPLANATIONS.controle,
        inPractice:
          "Je zag vrienden en familie minder, legde verantwoording af over waar je was of wat je uitgaf, en liep op eieren om een uitbarsting te voorkomen.",
      },
      idealiseren: {
        explanation: EXPLANATIONS.idealiseren,
        inPractice:
          "Het begin voelde als een sprookje. Daarna kwamen kritiek, kilte of afwijzing, en telkens als je wilde vertrekken kwam de charmante kant terug. Daardoor kan het nu nog moeilijk zijn om los te laten.",
      },
    },
    redFlagExplanations: RED_FLAGS_RELATIE,
    redFlagsNone:
      "Je hebt bij geen enkele stelling \"Vaak\" of \"Altijd\" geantwoord. Dat wijst niet op een structureel patroon. Blijft de relatie je toch bezighouden? Dan is dat gevoel het waard om serieus te nemen.",
    rungMeaning: {
      1: [
        "Je herkende weinig van de gedragingen die bij narcisme horen. Op basis van jouw antwoorden lijkt er geen sprake te zijn geweest van een structureel narcistisch patroon.",
        "Een relatie die eindigt kan toch veel pijn doen, ook zonder narcisme. Blijft er iets knagen? Bespreek het met iemand die je vertrouwt.",
      ],
      2: [
        "Je herkende enkele signalen, maar ze kwamen niet vaak of niet in alle categorieën voor. Veel mensen vertonen af en toe zulk gedrag, zeker onder stress.",
        "Het kan helpen om terug te kijken welke momenten je het meest zijn bijgebleven. Heb je nog contact met je ex? Let dan op of deze patronen terugkomen.",
      ],
      3: [
        "Je herkende duidelijke signalen van narcistisch gedrag. Deze patronen kwamen regelmatig terug en hebben waarschijnlijk invloed gehad op hoe jij je voelde, misschien nog steeds.",
        "Het kan helpen om voor jezelf op een rij te zetten wat er gebeurde en hoe je je daarbij voelde. Praat erover met iemand die je vertrouwt. Dat helpt om het te plaatsen en los te laten.",
      ],
      4: [
        "Je herkende sterke signalen van narcistisch gedrag, in meerdere categorieën en met grote regelmaat. Een relatie met zulke patronen kan veel van je vragen, ook nadat die voorbij is: van je zelfvertrouwen, je energie en je vertrouwen in anderen.",
        RUNG_HELP,
      ],
      5: [
        "Je herkende zeer sterke signalen van narcistisch gedrag. Bijna alle beschreven gedragingen kwamen vaak of altijd voor. Dat is zwaar, en het is begrijpelijk als je je nog steeds uitgeput, verward of onzeker voelt.",
        "Zorg goed voor jezelf en zoek steun, bij voorkeur professionele hulp. Voel je je nog steeds niet veilig, word je lastiggevallen of bedreigd door je ex? Neem dan contact op met Veilig Thuis (0800-2000). Bij acuut gevaar bel je altijd 112.",
      ],
    },
    nextSteps: [
      {
        title: "Beperk het contact waar je kunt",
        text: "Hoe minder contact, hoe minder ruimte voor oude patronen. Moet je contact houden, bijvoorbeeld voor de kinderen? Houd het dan kort, zakelijk en het liefst op schrift.",
      },
      DIARY_STEP,
      {
        title: "Praat met iemand die je vertrouwt",
        text: "Een vriend(in), familielid, je huisarts of een psycholoog. Hardop vertellen wat je hebt meegemaakt helpt om het te verwerken en je eigen oordeel weer te vertrouwen.",
      },
    ],
    closing: [
      "Wat je ook voelt: het telt. Je verdient een relatie waarin je je veilig, gezien en gewaardeerd voelt.",
      ...SIGN_OFF,
    ],
  },

  familie: {
    intro: {
      greeting: "Hoi,",
      paragraphs: [
        "Fijn dat je de tijd hebt genomen om de check in te vullen. Dat je hier bent, zegt al iets: het contact met dit familielid houdt je bezig, en dat gevoel verdient aandacht.",
        "In dit rapport lees je hoe de antwoorden die je gaf zich verhouden tot patronen die vaak voorkomen bij narcistisch gedrag. Familie kies je niet, en juist daarom kan dit extra ingewikkeld voelen. Neem er rustig de tijd voor. Er is geen goed of fout, en je hoeft niets meteen te beslissen.",
      ],
    },
    totalScoreText:
      "Je totaalscore laat zien hoe vaak je de beschreven gedragingen herkent bij dit familielid. Hoe hoger de score, hoe meer en hoe vaker je deze signalen ziet.",
    inPracticeLabel: "In de familie:",
    categories: {
      grootheid: {
        explanation: EXPLANATIONS.grootheid,
        inPractice:
          "Familiebijeenkomsten draaien om dit familielid. Jouw keuzes en successen worden klein gemaakt of vergeleken, en kritiek, hoe voorzichtig ook, leidt tot boosheid of gekwetstheid.",
      },
      empathie: {
        explanation: EXPLANATIONS.empathie,
        inPractice:
          "Je voelt je niet gezien, juist op momenten dat je steun nodig hebt. Je verdriet wordt weggewuifd, je krijgt te horen dat je overdrijft, en echte excuses blijven uit.",
      },
      manipulatie: {
        explanation: EXPLANATIONS.manipulatie,
        inPractice:
          "Na een gesprek weet je niet meer wat er nou eigenlijk gebeurd is. Vroegere gebeurtenissen worden anders verteld, je voelt je schuldig over dingen die jij niet deed, en je twijfelt aan je eigen herinneringen.",
      },
      controle: {
        explanation: EXPLANATIONS.controle,
        inPractice:
          "Er is bemoeienis met je keuzes, je partner of je opvoeding. Familieleden worden tegen elkaar uitgespeeld, en je past je gedrag aan om ruzie of een uitbarsting te voorkomen.",
      },
      idealiseren: {
        explanation: EXPLANATIONS.idealiseren,
        inPractice:
          "Het ene moment ben je de favoriet, het volgende moment krijg je kritiek of word je buitengesloten. Na afstand komt de warme kant terug, en je blijft hopen op het contact dat je zou willen.",
      },
    },
    redFlagExplanations: RED_FLAGS_FAMILIE,
    redFlagsNone:
      "Je hebt bij geen enkele stelling \"Vaak\" of \"Altijd\" geantwoord. Dat is een goed teken. Blijf wel letten op hoe je je voelt in het contact: dat is altijd het belangrijkste kompas.",
    rungMeaning: {
      1: [
        "Je herkent weinig van de gedragingen die bij narcisme horen. Op basis van jouw antwoorden lijkt er geen sprake van een structureel narcistisch patroon.",
        "Dat betekent niet dat het contact altijd makkelijk is: in elke familie zijn er spanningen. Blijft er toch iets knagen? Neem dat gevoel serieus en bespreek het met iemand die je vertrouwt.",
      ],
      2: [
        "Je herkent enkele signalen, maar ze komen niet vaak of niet in alle categorieën voor. Veel mensen vertonen af en toe zulk gedrag, zeker onder stress.",
        "Het is goed om alert te blijven. Let op of deze momenten vaker voorkomen of erger worden, en of dit familielid bereid is om naar het eigen gedrag te kijken als je het benoemt.",
      ],
      3: [
        "Je herkent duidelijke signalen van narcistisch gedrag. Deze patronen komen regelmatig terug en hebben waarschijnlijk invloed op hoe jij je voelt, in het contact en daarbuiten.",
        "Het kan helpen om voor jezelf op een rij te zetten wat er gebeurt en hoe je je daarbij voelt. Praat erover met iemand buiten de familie. Een frisse blik helpt je om helderder te zien wat jij nodig hebt.",
      ],
      4: [
        "Je herkent sterke signalen van narcistisch gedrag, in meerdere categorieën en met grote regelmaat. Een familieband met zulke patronen kan veel van je vragen: van je zelfvertrouwen, je energie en je andere relaties.",
        RUNG_HELP,
      ],
      5: [
        "Je herkent zeer sterke signalen van narcistisch gedrag. Bijna alle beschreven gedragingen komen vaak of altijd voor. Dat is zwaar, en het is begrijpelijk als je je uitgeput, verward of schuldig voelt.",
        "Zorg goed voor jezelf en zoek steun, bij voorkeur professionele hulp. Voel je je niet veilig, ben je bang voor dit familielid of word je bedreigd? Neem dan contact op met Veilig Thuis (0800-2000). Bij acuut gevaar bel je altijd 112.",
      ],
    },
    nextSteps: [
      {
        title: "Stel grenzen, en houd ze vast",
        text: "Bepaal voor jezelf wat je wel en niet accepteert, bijvoorbeeld welke onderwerpen je niet bespreekt of hoe vaak je afspreekt. Verwoord dat kort en rustig. Je hoeft je grenzen niet uitgebreid te verdedigen, ook niet tegenover familie.",
      },
      DIARY_STEP,
      {
        title: "Praat met iemand buiten de familie",
        text: "Een vriend(in), je partner, je huisarts of een psycholoog. Iemand die niet in de familie zit, kijkt met een frisse blik en helpt je om de situatie scherper te zien.",
      },
    ],
    closing: [
      "Wat je ook besluit: jouw gevoel telt. Je verdient contact waarin je je veilig, gezien en gewaardeerd voelt, ook binnen je familie.",
      ...SIGN_OFF,
    ],
  },
};

export function getReportCopy(relation: Relation): ReportCopy {
  return COPY[relation];
}
