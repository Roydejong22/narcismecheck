import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Img,
  Link,
  Preview,
  Section,
  Text,
} from "@react-email/components";
import type { CSSProperties } from "react";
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
  REPORT_PDF_NOTE,
  REPORT_PREVIEW,
  RUNG_MEANING,
  RUNG_MEANING_TITLE,
  TOTAL_SCORE_TEXT,
  TOTAL_SCORE_TITLE,
} from "../lib/report-content";
import { ANSWER_OPTIONS, CATEGORY_NAME, LADDER } from "../lib/site-content";
import type { ScoreResult } from "../lib/scoring";

type Props = { result: ScoreResult; siteUrl: string };

const c = {
  ink: "#20283b",
  navy: "#101b36",
  soft: "#20283b",
  muted: "#778097",
  line: "#e8eaf1",
  bg: "#f7f8fc",
  accent: "#7957e8",
  accentSoft: "#f0ecff",
};

export default function NarcismeRapport({ result, siteUrl }: Props) {
  return (
    <Html lang="nl">
      <Head />
      <Preview>{REPORT_PREVIEW}</Preview>
      <Body style={{ backgroundColor: c.bg, fontFamily: "Inter, Helvetica, Arial, sans-serif", color: c.ink, margin: 0 }}>
        <Container style={{ maxWidth: 600, margin: "0 auto", padding: "24px 16px" }}>
          <Section style={{ padding: "4px 4px 16px" }}>
            <Img src={`${siteUrl}/logo.png`} alt="narcismecheck" height="28" style={{ height: 28, width: "auto" }} />
          </Section>
          <Section style={card}>
            <Heading as="h1" style={{ fontSize: 26, lineHeight: "32px", margin: "0 0 16px", color: c.navy, fontWeight: 700 }}>
              Jouw Narcisme Rapport
            </Heading>
            <Text style={p}>{REPORT_INTRO.greeting}</Text>
            {REPORT_INTRO.paragraphs.map((t) => (
              <Text key={t} style={p}>{t}</Text>
            ))}
            <Text style={{ ...p, backgroundColor: c.accentSoft, borderRadius: 10, padding: "10px 14px", color: c.navy, margin: "4px 0 0" }}>
              {REPORT_PDF_NOTE}
            </Text>
          </Section>

          {/* Totaalscore + ladder */}
          <Section style={card}>
            <Heading as="h2" style={h2}>{TOTAL_SCORE_TITLE}</Heading>
            <Text style={{ fontSize: 48, fontWeight: 700, color: c.accent, margin: "0 0 4px", lineHeight: "52px" }}>
              {result.percent}%
            </Text>
            <Text style={{ ...p, marginTop: 0 }}>{TOTAL_SCORE_TEXT}</Text>
            {[...LADDER].reverse().map((step) => {
              const active = step.rung === result.rung;
              return (
                <div
                  key={step.rung}
                  style={{
                    padding: "10px 14px",
                    marginBottom: 6,
                    borderRadius: 10,
                    border: `1px solid ${active ? c.accent : c.line}`,
                    backgroundColor: active ? c.accentSoft : "#ffffff",
                    color: active ? c.accent : c.soft,
                    fontWeight: active ? 700 : 400,
                    fontSize: 15,
                  }}
                >
                  {step.rung}. {step.label} <span style={{ color: c.muted, fontWeight: 400 }}>({step.range})</span>
                  {active ? "  ← jouw uitslag" : ""}
                </div>
              );
            })}
          </Section>

          {/* Per categorie */}
          <Section style={card}>
            <Heading as="h2" style={h2}>{CATEGORIES_TITLE}</Heading>
            <Text style={p}>{CATEGORIES_INTRO}</Text>
            {result.categories.map((cat) => (
              <div key={cat.id} style={{ marginTop: 24 }}>
                <Text style={{ fontSize: 16, fontWeight: 700, margin: "0 0 6px" }}>
                  {CATEGORY_NAME[cat.id]}: {cat.percent}%
                </Text>
                <div style={{ backgroundColor: c.line, borderRadius: 6, height: 10, width: "100%" }}>
                  <div
                    style={{
                      backgroundColor: c.accent,
                      borderRadius: 6,
                      height: 10,
                      width: `${Math.max(cat.percent, 2)}%`,
                    }}
                  />
                </div>
                <Text style={p}>{CATEGORY_CONTENT[cat.id].explanation}</Text>
                <Text style={{ ...p, color: c.soft }}>
                  <strong>In een relatie: </strong>
                  {CATEGORY_CONTENT[cat.id].inRelationship}
                </Text>
              </div>
            ))}
          </Section>

          {/* Rode vlaggen */}
          <Section style={card}>
            <Heading as="h2" style={h2}>{RED_FLAGS_TITLE}</Heading>
            {result.redFlags.length === 0 ? (
              <Text style={p}>{RED_FLAGS_NONE}</Text>
            ) : (
              <>
                <Text style={p}>{RED_FLAGS_INTRO}</Text>
                {result.redFlags.map((flag) => (
                  <div key={flag.id} style={{ borderLeft: `3px solid ${c.accent}`, padding: "2px 0 2px 12px", margin: "16px 0" }}>
                    <Text style={{ ...p, fontWeight: 700, margin: 0 }}>
                      &ldquo;{flag.text}&rdquo;{" "}
                      <span style={{ color: c.accent, fontWeight: 400 }}>({ANSWER_OPTIONS[flag.answer].label})</span>
                    </Text>
                    <Text style={{ ...p, color: c.soft, margin: "4px 0 0" }}>{RED_FLAG_EXPLANATIONS[flag.id]}</Text>
                  </div>
                ))}
              </>
            )}
          </Section>

          {/* Wat betekent dit */}
          <Section style={card}>
            <Heading as="h2" style={h2}>{RUNG_MEANING_TITLE}</Heading>
            {RUNG_MEANING[result.rung].map((t) => (
              <Text key={t} style={p}>{t}</Text>
            ))}
          </Section>

          {/* Vervolgstappen */}
          <Section style={card}>
            <Heading as="h2" style={h2}>{NEXT_STEPS_TITLE}</Heading>
            {NEXT_STEPS.map((step, i) => (
              <div key={step.title} style={{ marginBottom: 12 }}>
                <Text style={{ ...p, fontWeight: 700, margin: "12px 0 2px" }}>
                  {i + 1}. {step.title}
                </Text>
                <Text style={{ ...p, margin: 0 }}>{step.text}</Text>
              </div>
            ))}
          </Section>

          {/* Hulp */}
          <Section style={{ ...card, backgroundColor: c.accentSoft, borderColor: c.line }}>
            <Heading as="h2" style={h2}>{HELP.title}</Heading>
            <Text style={p}>{HELP.text}</Text>
            {HELP.lines.map((l) => (
              <Text key={l} style={{ ...p, fontWeight: 700, margin: "4px 0" }}>{l}</Text>
            ))}
          </Section>

          <Section style={{ padding: "8px 4px" }}>
            {REPORT_CLOSING.map((t) => (
              <Text key={t} style={p}>{t}</Text>
            ))}
            <Hr style={{ borderColor: c.line, margin: "24px 0" }} />
            <Text style={{ fontSize: 12, color: c.muted }}>
              <Link href={siteUrl} style={{ color: c.muted }}>narcismecheck.nl</Link>
              {" · "}
              <Link href={`${siteUrl}/privacy`} style={{ color: c.muted }}>Privacy</Link>
              {" · "}
              <Link href={`${siteUrl}/contact`} style={{ color: c.muted }}>Contact</Link>
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

const card: CSSProperties = {
  backgroundColor: "#ffffff",
  border: `1px solid ${c.line}`,
  borderRadius: 14,
  padding: "24px",
  marginBottom: 16,
};
const h2: CSSProperties = { fontSize: 20, lineHeight: "26px", margin: "0 0 12px", color: c.navy, fontWeight: 700 };
const p: CSSProperties = { fontSize: 15, lineHeight: "24px", margin: "0 0 12px" };
