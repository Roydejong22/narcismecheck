import { Document, Image, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import {
  CATEGORIES_INTRO,
  CATEGORIES_TITLE,
  CATEGORY_CONTENT,
  HELP,
  NEXT_STEPS,
  NEXT_STEPS_TITLE,
  RED_FLAGS_INTRO,
  RED_FLAGS_NONE,
  RED_FLAGS_TITLE,
  RED_FLAG_EXPLANATIONS,
  REPORT_CLOSING,
  REPORT_INTRO,
  RUNG_MEANING,
  RUNG_MEANING_TITLE,
  TOTAL_SCORE_TEXT,
  TOTAL_SCORE_TITLE,
} from "../lib/report-content";
import type { ScoreResult } from "../lib/scoring";
import { ANSWER_OPTIONS, CATEGORY_NAME, COMPANY, LADDER } from "../lib/site-content";

// PDF-versie van het Narcisme Rapport (bijlage bij de mail). Zelfde teksten als
// de mail en de bedankpagina: zie /lib/report-content.ts.

const c = {
  navy: "#101b36",
  ink: "#20283b",
  muted: "#778097",
  line: "#e8eaf1",
  section: "#f7f8fc",
  accent: "#7957e8",
  accentSoft: "#f0ecff",
};

const s = StyleSheet.create({
  page: { paddingTop: 48, paddingBottom: 64, paddingHorizontal: 48, fontFamily: "Helvetica", fontSize: 10.5, color: c.ink, lineHeight: 1.5 },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 28 },
  logo: { height: 22 },
  meta: { fontSize: 9, color: c.muted },
  h1: { fontFamily: "Helvetica-Bold", fontSize: 24, color: c.navy, marginBottom: 12, lineHeight: 1.2 },
  h2: { fontFamily: "Helvetica-Bold", fontSize: 15, color: c.navy, marginBottom: 8, lineHeight: 1.3 },
  h3: { fontFamily: "Helvetica-Bold", fontSize: 11, color: c.navy },
  p: { marginBottom: 6 },
  muted: { color: c.muted },
  section: { marginTop: 22 },
  card: { borderWidth: 1, borderColor: c.line, borderRadius: 10, padding: 18 },
  score: { fontFamily: "Helvetica-Bold", fontSize: 44, color: c.accent, lineHeight: 1 },
  rung: { flexDirection: "row", alignItems: "center", borderWidth: 1, borderColor: c.line, borderRadius: 6, paddingVertical: 6, paddingHorizontal: 8, marginBottom: 4 },
  rungActive: { borderColor: c.accent, backgroundColor: c.accentSoft },
  rungNumber: { width: 16, height: 16, borderRadius: 4, backgroundColor: c.section, marginRight: 8, alignItems: "center", justifyContent: "center" },
  rungNumberText: { color: c.muted, fontSize: 8, fontFamily: "Helvetica-Bold", lineHeight: 1 },
  rungNumberActive: { backgroundColor: c.accent },
  barTrack: { height: 6, borderRadius: 3, backgroundColor: c.section, marginVertical: 6 },
  bar: { height: 6, borderRadius: 3 },
  flag: { borderLeftWidth: 3, borderLeftColor: c.accent, paddingLeft: 10, marginBottom: 10 },
  stepNumber: { width: 20, height: 20, borderRadius: 10, backgroundColor: c.accentSoft, marginRight: 10, alignItems: "center", justifyContent: "center" },
  stepNumberText: { color: c.accent, fontSize: 9, fontFamily: "Helvetica-Bold", lineHeight: 1 },
  help: { backgroundColor: c.navy, borderRadius: 10, padding: 18, color: "#ffffff" },
  // Geen dynamisch paginanummer (Text render): dat laat de voettekst verdwijnen
  footer: { position: "absolute", bottom: 28, left: 48, right: 48, flexDirection: "row", justifyContent: "space-between", fontSize: 8, color: c.muted, lineHeight: 1 },
});

type Props = { result: ScoreResult; logo: Buffer; createdAt: Date };

export default function RapportPdf({ result, logo, createdAt }: Props) {
  const rungLabel = LADDER[result.rung - 1].label;
  const dateLabel = createdAt.toLocaleDateString("nl-NL", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Amsterdam" });

  return (
    <Document
      title="Jouw Narcisme Rapport"
      author="narcismecheck.nl"
      creator="narcismecheck.nl"
      producer="narcismecheck.nl"
      language="nl"
      creationDate={createdAt}
      modificationDate={createdAt}
    >
      <Page size="A4" style={s.page}>
        <View style={s.header} fixed>
          {/* eslint-disable-next-line jsx-a11y/alt-text */}
          <Image src={logo} style={s.logo} />
          <Text style={s.meta}>{dateLabel}</Text>
        </View>

        {/* Voettekst op elke pagina. Staat bewust bovenaan: na de inhoud geplaatst
            verdwijnt een vaste voettekst bij meerdere pagina's. */}
        <View style={s.footer} fixed>
          <Text>
            {COMPANY.name} · {COMPANY.address} · KvK {COMPANY.kvk} · narcismecheck.nl
          </Text>
        </View>

        <Text style={s.h1}>Jouw Narcisme Rapport</Text>
        <Text style={s.p}>{REPORT_INTRO.greeting}</Text>
        {REPORT_INTRO.paragraphs.map((t) => (
          <Text key={t} style={s.p}>
            {t}
          </Text>
        ))}

        {/* Totaalscore + ladder */}
        <View style={[s.card, s.section, { flexDirection: "row" }]} wrap={false}>
          <View style={{ flex: 1, paddingRight: 18 }}>
            <Text style={[s.muted, { fontFamily: "Helvetica-Bold", fontSize: 9, marginBottom: 6 }]}>{TOTAL_SCORE_TITLE}</Text>
            <Text style={s.score}>{result.percent}%</Text>
            <Text style={[s.h3, { marginTop: 6, marginBottom: 8 }]}>{rungLabel}</Text>
            <Text style={[s.muted, { fontSize: 9.5 }]}>{TOTAL_SCORE_TEXT}</Text>
          </View>
          <View style={{ flex: 1.1 }}>
            {[...LADDER].reverse().map((step) => {
              const active = step.rung === result.rung;
              return (
                <View key={step.rung} style={[s.rung, active ? s.rungActive : {}, { marginLeft: (5 - step.rung) * 8 }]}>
                  <View style={[s.rungNumber, active ? s.rungNumberActive : {}]}>
                    <Text style={[s.rungNumberText, active ? { color: "#ffffff" } : {}]}>{step.rung}</Text>
                  </View>
                  <Text style={{ flex: 1, fontSize: 9.5, fontFamily: active ? "Helvetica-Bold" : "Helvetica", color: active ? c.navy : c.ink }}>
                    {step.label}
                  </Text>
                  <Text style={{ fontSize: 8, color: active ? c.accent : c.muted, fontFamily: active ? "Helvetica-Bold" : "Helvetica" }}>
                    {active ? "Jouw uitslag" : step.range}
                  </Text>
                </View>
              );
            })}
          </View>
        </View>

        {/* Per categorie */}
        <View style={s.section}>
          <Text style={s.h2}>{CATEGORIES_TITLE}</Text>
          <Text style={[s.p, s.muted]}>{CATEGORIES_INTRO}</Text>
          {result.categories.map((cat) => {
            const isTop = cat.id === result.topCategory;
            return (
              <View key={cat.id} style={{ marginTop: 12 }} wrap={false}>
                <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
                  <Text style={s.h3}>{CATEGORY_NAME[cat.id]}</Text>
                  <Text style={[s.h3, { color: isTop ? c.accent : c.navy }]}>{cat.percent}%</Text>
                </View>
                <View style={s.barTrack}>
                  <View style={[s.bar, { width: `${Math.max(cat.percent, 2)}%`, backgroundColor: isTop ? c.accent : "#c3c7d3" }]} />
                </View>
                <Text style={s.p}>{CATEGORY_CONTENT[cat.id].explanation}</Text>
                <Text style={s.p}>
                  <Text style={{ fontFamily: "Helvetica-Bold", color: c.navy }}>In een relatie: </Text>
                  {CATEGORY_CONTENT[cat.id].inRelationship}
                </Text>
              </View>
            );
          })}
        </View>

        {/* Rode vlaggen */}
        <View style={s.section}>
          <Text style={s.h2}>{RED_FLAGS_TITLE}</Text>
          {result.redFlags.length === 0 ? (
            <Text style={s.p}>{RED_FLAGS_NONE}</Text>
          ) : (
            <>
              <Text style={[s.p, s.muted, { marginBottom: 10 }]}>{RED_FLAGS_INTRO}</Text>
              {result.redFlags.map((flag) => (
                <View key={flag.id} style={s.flag} wrap={false}>
                  <Text style={{ fontFamily: "Helvetica-Bold", color: c.navy }}>
                    “{flag.text}” <Text style={{ color: c.accent }}>({ANSWER_OPTIONS[flag.answer].label})</Text>
                  </Text>
                  <Text style={{ marginTop: 2 }}>{RED_FLAG_EXPLANATIONS[flag.id]}</Text>
                </View>
              ))}
            </>
          )}
        </View>

        {/* Wat betekent dit */}
        <View style={s.section} wrap={false}>
          <Text style={s.h2}>{RUNG_MEANING_TITLE}</Text>
          {RUNG_MEANING[result.rung].map((t) => (
            <Text key={t} style={s.p}>
              {t}
            </Text>
          ))}
        </View>

        {/* Vervolgstappen */}
        <View style={s.section}>
          <Text style={s.h2}>{NEXT_STEPS_TITLE}</Text>
          {NEXT_STEPS.map((step, i) => (
            <View key={step.title} style={{ flexDirection: "row", marginTop: 8 }} wrap={false}>
              <View style={s.stepNumber}>
                <Text style={s.stepNumberText}>{i + 1}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={s.h3}>{step.title}</Text>
                <Text>{step.text}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Hulp */}
        <View style={[s.section, s.help]} wrap={false}>
          <Text style={[s.h2, { color: "#ffffff" }]}>{HELP.title}</Text>
          <Text style={{ color: "#d6d9e3", marginBottom: 6 }}>{HELP.text}</Text>
          {HELP.lines.map((l) => (
            <Text key={l} style={{ fontFamily: "Helvetica-Bold" }}>
              {l}
            </Text>
          ))}
        </View>

        <View style={s.section} wrap={false}>
          {REPORT_CLOSING.map((t) => (
            <Text key={t}>{t}</Text>
          ))}
        </View>
      </Page>
    </Document>
  );
}
