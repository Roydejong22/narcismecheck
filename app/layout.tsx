import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { COMPANY } from "@/lib/site-content";
import { getSiteUrl } from "@/lib/site-url";
import logo from "@/public/logo.png";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

const title = "Narcisme Check – Ligt het aan mij, of is mijn (ex-)partner een narcist? | narcismecheck.nl";
const description =
  "Herken jij narcistisch gedrag bij je partner, ex of een familielid? Doe de check in 3 minuten: 20 herkenbare stellingen over manipulatie, gaslighting, controle en het hot-cold patroon.";

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title,
  description,
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "narcismecheck.nl",
    locale: "nl_NL",
    type: "website",
  },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl" className={inter.variable}>
      <body className="flex min-h-svh flex-col font-sans">
        <header className="border-b border-line bg-surface pt-[env(safe-area-inset-top)]">
          <div className="mx-auto flex h-16 w-full max-w-site items-center px-5 sm:px-8">
            <Link href="/" className="flex items-center" aria-label="narcismecheck, naar de homepage">
              <Image src={logo} alt="narcismecheck" priority className="h-7 w-auto sm:h-8" />
            </Link>
          </div>
        </header>

        <main className="w-full flex-1">{children}</main>

        <footer className="border-t border-line bg-section pb-[env(safe-area-inset-bottom)] text-muted">
          <div className="mx-auto grid max-w-site gap-8 px-5 py-10 text-sm sm:grid-cols-[1fr_auto] sm:gap-12 sm:px-8">
            <div className="max-w-md space-y-4 leading-relaxed">
              <Image src={logo} alt="narcismecheck" className="h-6 w-auto" />
              <p>
                Voel je je onveilig? Bel Veilig Thuis:{" "}
                <a href="tel:08002000" className="font-semibold text-navy hover:underline">0800-2000</a> (gratis, 24/7).
                Bij acuut gevaar: <a href="tel:112" className="font-semibold text-navy hover:underline">112</a>.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <nav className="flex flex-wrap gap-x-6 gap-y-2 font-medium text-ink sm:flex-col">
                <Link href="/privacy" className="transition-colors hover:text-accent">Privacy</Link>
                <Link href="/voorwaarden" className="transition-colors hover:text-accent">Voorwaarden</Link>
                <Link href="/contact" className="transition-colors hover:text-accent">Contact</Link>
              </nav>
              <div className="space-y-1 tabular-nums">
                <p>{COMPANY.name}</p>
                <p>{COMPANY.address}</p>
                <p>KvK {COMPANY.kvk}</p>
                <p>© {new Date().getFullYear()} narcismecheck.nl</p>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
