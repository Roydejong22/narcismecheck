const PRODUCTION_URL = "https://narcismecheck.nl";

function clean(url: string): string {
  const trimmed = url.trim().replace(/\/+$/, "");
  return /^https?:\/\//.test(trimmed) ? trimmed : `https://${trimmed}`;
}

function isLocal(url: string): boolean {
  return /\/\/(localhost|127\.0\.0\.1|0\.0\.0\.0)(:|\/|$)/.test(url);
}

/**
 * Publieke URL van de site, zonder slash aan het eind. Gebruikt voor links in
 * e-mails, metadata en als terugval voor de Stripe-redirect.
 *
 * Volgorde: NEXT_PUBLIC_SITE_URL → het productiedomein van Vercel →
 * https://narcismecheck.nl. Op productie wordt een localhost-waarde (bijv.
 * per ongeluk overgenomen uit .env.example) altijd genegeerd.
 */
export function getSiteUrl(): string {
  const isProduction = process.env.NODE_ENV === "production" && process.env.VERCEL_ENV !== "development";
  const candidates = [process.env.NEXT_PUBLIC_SITE_URL, process.env.VERCEL_PROJECT_PRODUCTION_URL];

  for (const candidate of candidates) {
    if (!candidate) continue;
    const url = clean(candidate);
    if (isProduction && isLocal(url)) continue;
    return url;
  }
  return isProduction ? PRODUCTION_URL : "http://localhost:3000";
}

/**
 * URL waarop de bezoeker de site nu echt bekijkt, afgeleid van het verzoek.
 * Hiermee stuurt Stripe de klant na betalen terug naar hetzelfde domein waar
 * die vandaan kwam, ongeacht de environment variables.
 */
export function getRequestOrigin(req: Request): string {
  const forwardedHost = req.headers.get("x-forwarded-host")?.split(",")[0]?.trim();
  const host = forwardedHost || req.headers.get("host");
  if (host) {
    const proto = req.headers.get("x-forwarded-proto")?.split(",")[0]?.trim() || (host.startsWith("localhost") ? "http" : "https");
    const origin = `${proto}://${host}`;
    if (process.env.NODE_ENV !== "production" || !isLocal(origin)) return origin;
  }
  return getSiteUrl();
}
