// =====================================================================
// ALLE TEKSTEN VAN HET NARCISME RAPPORT (de e-mail na betaling)
// Pas hier gerust teksten aan. De namen van categorieën en treden en de
// disclaimer staan in /lib/site-content.ts, omdat de website die ook toont.
// =====================================================================

import type { CategoryId, Rung } from "./site-content";

export const REPORT_SUBJECT = "Jouw Narcisme Rapport van narcismecheck.nl";

export const REPORT_PREVIEW =
  "Je volledige uitslag: je score op de narcisme-ladder, uitleg per categorie en wat je nu kunt doen.";

// PDF-bijlage bij de mail
export const REPORT_PDF_FILENAME = "Narcisme-Rapport.pdf";
export const REPORT_PDF_NOTE =
  "Je rapport zit ook als PDF in de bijlage van deze mail, zodat je het kunt bewaren of later rustig teruglezen.";

// 1. Persoonlijke opening
export const REPORT_INTRO = {
  greeting: "Hoi,",
  paragraphs: [
    "Fijn dat je de tijd hebt genomen om de check in te vullen. Dat je hier bent, zegt al iets: er is iets in je relatie dat je bezighoudt, en dat gevoel verdient aandacht.",
    "In dit rapport lees je hoe de antwoorden die je gaf zich verhouden tot patronen die vaak voorkomen bij narcistisch gedrag. Neem er rustig de tijd voor. Er is geen goed of fout, en je hoeft niets meteen te beslissen.",
  ],
};

// 2. Totaalscore
export const TOTAL_SCORE_TITLE = "Jouw totaalscore";
export const TOTAL_SCORE_TEXT =
  "Je totaalscore laat zien hoe vaak je de beschreven gedragingen herkent bij je (ex-)partner. Hoe hoger de score, hoe meer en hoe vaker je deze signalen ziet.";

// 3. Per categorie
export const CATEGORIES_TITLE = "Jouw score per categorie";
export const CATEGORIES_INTRO =
  "Narcistisch gedrag uit zich op verschillende manieren. Hieronder zie je per thema hoe sterk het in jouw antwoorden naar voren komt.";

export const CATEGORY_CONTENT: Record<
  CategoryId,
  { explanation: string; inRelationship: string }
> = {
  grootheid: {
    explanation:
      "Een opgeblazen zelfbeeld en een grote behoefte aan bewondering. Achter de zelfverzekerde buitenkant zit vaak een kwetsbaar gevoel van eigenwaarde dat steeds bevestiging nodig heeft.",
    inRelationship:
      "Jouw rol wordt het publiek. Gesprekken draaien om je partner, jouw successen worden klein gemaakt of overschaduwd, en kritiek, hoe voorzichtig ook, leidt tot boosheid of gekwetstheid.",
  },
  empathie: {
    explanation:
      "Moeite met (of weinig interesse in) het aanvoelen van wat een ander voelt. Je partner kan soms best begrip tonen, maar vooral als het hem of haar iets oplevert.",
    inRelationship:
      "Je voelt je alleen, juist op momenten dat je steun nodig hebt. Je verdriet wordt weggewuifd, je krijgt te horen dat je overdrijft, en echte excuses blijven uit.",
  },
  manipulatie: {
    explanation:
      "Het sturen van jouw gedachten en gevoelens om controle te houden. Bij gaslighting ga je twijfelen aan je eigen waarneming, geheugen of verstand.",
    inRelationship:
      "Na een gesprek weet je niet meer wat er nou eigenlijk gebeurd is. Je biedt excuses aan voor dingen die jij niet deed, en je voelt je steeds onzekerder over je eigen oordeel.",
  },
  controle: {
    explanation:
      "Het beperken van jouw vrijheid en je netwerk, soms openlijk, vaak heel geleidelijk. Isolatie maakt je afhankelijker en minder geneigd om hulp te zoeken.",
    inRelationship:
      "Je ziet vrienden en familie minder, je legt verantwoording af over waar je bent of wat je uitgeeft, en je loopt op eieren om een uitbarsting te voorkomen.",
  },
  idealiseren: {
    explanation:
      "Een terugkerende cyclus van op een voetstuk zetten, afwaarderen en weer terugwinnen. Deze wisseling tussen warm en koud maakt een relatie verwarrend en moeilijk los te laten.",
    inRelationship:
      "Het begin voelde als een sprookje. Daarna kwamen kritiek, kilte of afwijzing, en telkens als je wilt vertrekken komt de charmante kant terug. Je blijft hopen op de persoon van het begin.",
  },
};

// 4. Rode vlaggen
export const RED_FLAGS_TITLE = "Jouw rode vlaggen";
export const RED_FLAGS_INTRO =
  "Dit zijn de stellingen waarop je \"Vaak\" of \"Altijd\" antwoordde. Juist deze gedragingen verdienen extra aandacht, omdat ze structureel lijken.";
export const RED_FLAGS_NONE =
  "Je hebt bij geen enkele stelling \"Vaak\" of \"Altijd\" geantwoord. Dat is een goed teken. Blijf wel letten op hoe je je voelt in de relatie: dat is altijd het belangrijkste kompas.";

// Korte uitleg per stelling (gekoppeld aan de vraag-id uit /lib/questions.ts)
export const RED_FLAG_EXPLANATIONS: Record<string, string> = {
  q1: "Een sterk superioriteitsgevoel maakt een gelijkwaardige relatie lastig: jouw mening en behoeften tellen dan minder.",
  q2: "Kilte op momenten van verdriet is een kernsignaal van gebrek aan empathie. Je hoort steun te krijgen, geen afwijzing.",
  q3: "Dit heet schuldomkering. Daardoor komt de verantwoordelijkheid steeds bij jou te liggen in plaats van bij je partner.",
  q4: "Controle via je telefoon of verblijfplaats tast je privacy en vrijheid aan, ook als het wordt gebracht als 'bezorgdheid'.",
  q5: "Overweldigende aandacht in het begin (love bombing) kan een manier zijn om snel een sterke band en afhankelijkheid te creëren.",
  q6: "Een gevoel van recht op een speciale behandeling betekent vaak dat de relatie draait om wat je partner krijgt, niet om geven en nemen.",
  q7: "Wie je gevoelens steeds wegzet als overdreven, leert je om ze niet meer te vertrouwen. Je gevoelens zijn geldig.",
  q8: "Stelselmatig ontkennen wat er gebeurd is, is een vorm van gaslighting. Het ondermijnt je vertrouwen in je eigen geheugen.",
  q9: "Negatief praten over je naasten kan je langzaam isoleren, waardoor je partner steeds meer het middelpunt van je wereld wordt.",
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

// 5. Wat betekent dit? (één variant per trede)
export const RUNG_MEANING_TITLE = "Wat betekent dit?";
export const RUNG_MEANING: Record<Rung, string[]> = {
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
    "Je hoeft dit niet alleen te dragen. Overweeg om met een huisarts, psycholoog of hulpverlener te praten. Zij kunnen je helpen om te begrijpen wat er gebeurt en om je eigen grenzen weer te voelen.",
  ],
  5: [
    "Je herkent zeer sterke signalen van narcistisch gedrag. Bijna alle beschreven gedragingen komen vaak of altijd voor. Dat is zwaar, en het is begrijpelijk als je je uitgeput, verward of onzeker voelt.",
    "Zorg goed voor jezelf en zoek steun, bij voorkeur professionele hulp. Voel je je niet veilig, ben je bang voor je partner of word je bedreigd? Neem dan contact op met Veilig Thuis (0800-2000). Bij acuut gevaar bel je altijd 112.",
  ],
};

// 6. Praktische vervolgstappen
export const NEXT_STEPS_TITLE = "Praktische vervolgstappen";
export const NEXT_STEPS: { title: string; text: string }[] = [
  {
    title: "Stel grenzen, en houd ze vast",
    text: "Bepaal voor jezelf wat je wel en niet accepteert, en verwoord dat kort en rustig. Je hoeft je grenzen niet uitgebreid te verdedigen. Let op hoe je partner reageert: respect voor je grenzen is een belangrijke graadmeter.",
  },
  {
    title: "Houd een dagboek bij",
    text: "Schrijf op wat er gebeurt, wanneer, wat er gezegd werd en hoe je je voelde. Dat helpt tegen twijfel aan je eigen geheugen en geeft je overzicht. Bewaar het op een plek waar alleen jij bij kunt.",
  },
  {
    title: "Praat met iemand die je vertrouwt",
    text: "Een vriend(in), familielid, je huisarts of een psycholoog. Hardop vertellen wat je meemaakt doorbreekt het isolement en helpt je om de situatie scherper te zien.",
  },
];

// 7. Hulp nodig?
export const HELP = {
  title: "Hulp nodig?",
  text: "Maak je je zorgen om je veiligheid of wil je anoniem advies? Je kunt altijd terecht bij:",
  lines: [
    "Veilig Thuis: 0800-2000 (gratis, 24/7). Ook voor advies als je twijfelt.",
    "Bij acuut gevaar: bel 112.",
  ],
};

// 8. Afsluiting
export const REPORT_CLOSING = [
  "Wat je ook besluit: jouw gevoel telt. Je verdient een relatie waarin je je veilig, gezien en gewaardeerd voelt.",
  "Hartelijke groet,",
  "Het team van narcismecheck.nl",
];
