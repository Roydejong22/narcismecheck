import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Narcisme Check – Ligt het aan mij, of is mijn (ex-)partner een narcist?";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), "public/logo.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#ffffff",
          color: "#101b36",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} height={56} width={319} alt="" />
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 68, lineHeight: 1.08, fontWeight: 700, letterSpacing: "-0.03em" }}>
            Ligt het aan mij, of is mijn (ex-)partner een narcist?
          </div>
          <div style={{ fontSize: 36, color: "#778097" }}>Doe de check in 3 minuten.</div>
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          {[1, 2, 3, 4, 5].map((n) => (
            <div
              key={n}
              style={{ width: 120, height: 14, borderRadius: 7, background: n === 3 ? "#7957e8" : "#e8eaf1" }}
            />
          ))}
        </div>
      </div>
    ),
    size,
  );
}
