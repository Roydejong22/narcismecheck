import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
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
