import type { Metadata } from "next";
import { TextPage } from "@/components/ui";

export const metadata: Metadata = { title: "Privacyverklaring | narcismecheck.nl" };

// PLACEHOLDER: laat deze tekst controleren en aanvullen voordat je live gaat.
export default function PrivacyPage() {
  return (
    <TextPage title="Privacyverklaring">
      <p>[Placeholder] Laatst bijgewerkt: [datum]. Deze privacyverklaring geldt voor narcismecheck.nl, een dienst van [bedrijfsnaam], [adres], KvK [nummer].</p>
      <h2>Welke gegevens verwerken we?</h2>
      <p>
        Je antwoorden op de check worden alleen in je eigen browser bewaard (localStorage). Als je het rapport koopt,
        sturen we je antwoorden als een reeks cijfers mee met je betaling, zodat we je rapport kunnen opstellen. We
        vragen en bewaren nooit de naam of andere gegevens van je (ex-)partner.
      </p>
      <p>Daarnaast verwerken we je e-mailadres en, bij een aankoop, je betaalgegevens.</p>
      <h2>Waarvoor gebruiken we ze?</h2>
      <ul className="list-disc space-y-1 pl-5">
        <li>Om je resultaat en rapport per e-mail te versturen.</li>
        <li>Om je betaling af te handelen.</li>
        <li>Om je af en toe tips te sturen, als je daarvoor toestemming gaf. Afmelden kan via elke e-mail.</li>
      </ul>
      <h2>Met wie delen we gegevens?</h2>
      <p>
        We gebruiken Stripe voor betalingen en Resend voor het versturen van e-mail. Met deze partijen hebben we
        verwerkersafspraken. We verkopen je gegevens nooit.
      </p>
      <h2>Hoe lang bewaren we ze?</h2>
      <p>[Placeholder: bewaartermijnen, bijv. betaalgegevens 7 jaar vanwege de fiscale bewaarplicht.]</p>
      <h2>Je rechten</h2>
      <p>
        Je kunt je gegevens inzien, laten aanpassen of laten verwijderen. Stuur daarvoor een bericht via de
        contactpagina. Je kunt ook een klacht indienen bij de Autoriteit Persoonsgegevens.
      </p>
    </TextPage>
  );
}
