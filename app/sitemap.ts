import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  return ["", "/quiz", "/privacy", "/voorwaarden", "/contact"].map((path) => ({ url: `${base}${path}` }));
}
