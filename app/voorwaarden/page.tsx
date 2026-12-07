import type { Metadata } from "next";
import { TextPage } from "@/components/ui";
import { COMPANY, DISCLAIMER, PRICE_LABEL } from "@/lib/site-content";

export const metadata: Metadata = { title: "Algemene voorwaarden | narcismecheck.nl" };

// PLACEHOLDER: laat deze tekst juridisch controleren voordat je live gaat.
export default function VoorwaardenPage() {
  return (
    <TextPage title="Algemene voorwaarden">
      <p>Deze voorwaarden gelden voor alle aankopen op narcismecheck.nl, een dienst van {COMPANY.name}, {COMPANY.address}, KvK {COMPANY.kvk}.</p>
      <h2>Het product</h2>
      <p>
        Het Narcisme Rapport is een digitaal rapport van {PRICE_LABEL} (incl. btw), dat na betaling automatisch naar het
        opgegeven e-mailadres wordt gestuurd.
      </p>
      <h2>Herroepingsrecht</h2>
      <p>
        Omdat het rapport direct na betaling digitaal wordt geleverd, vraag je bij het afrekenen uitdrukkelijk om
        directe levering en verklaar je dat je daarmee afstand doet van je herroepingsrecht.
      </p>
      <h2>Geen diagnose</h2>
      <p>{DISCLAIMER}</p>
      <h2>Aansprakelijkheid</h2>
      <p>
        Het rapport helpt je patronen te herkennen en vervangt geen professioneel advies. {COMPANY.name} is niet
        aansprakelijk voor beslissingen die je op basis van het rapport neemt. Onze aansprakelijkheid is in alle gevallen
        beperkt tot het bedrag dat je voor het rapport hebt betaald.
      </p>
      <h2>Klachten</h2>
      <p>Heb je een klacht? Laat het ons weten via de contactpagina. We reageren binnen [termijn] werkdagen.</p>
    </TextPage>
  );
}
