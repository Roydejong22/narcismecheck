import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Lokaal testen via http://127.0.0.1:3000 (naast localhost). Zonder dit
  // blokkeert de dev-server de scripts en blijft bijv. /quiz leeg.
  allowedDevOrigins: ["127.0.0.1"],
  // De PDF-generator draait als gewone Node-module op de server.
  serverExternalPackages: ["@react-pdf/renderer"],
  // Het logo wordt in de PDF gezet: zorg dat het bestand meegaat in de
  // serverless functions op Vercel.
  outputFileTracingIncludes: {
    "/bedankt": ["./public/logo.png"],
    "/api/webhook/stripe": ["./public/logo.png"],
  },
};

export default nextConfig;
