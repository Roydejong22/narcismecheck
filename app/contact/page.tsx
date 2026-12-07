import type { Metadata } from "next";
import { TextPage } from "@/components/ui";
import { COMPANY } from "@/lib/site-content";

export const metadata: Metadata = { title: "Contact | narcismecheck.nl" };

// PLACEHOLDER: vul je eigen gegevens in.
export default function ContactPage() {
  return (
    <TextPage title="Contact">
      <p>Vragen over je rapport of je betaling? We helpen je graag.</p>
      <p>
        E-mail: <a href="mailto:info@narcismecheck.nl">info@narcismecheck.nl</a>
        <br />
        {COMPANY.name} · {COMPANY.address} · KvK {COMPANY.kvk} · btw [nummer]
      </p>
      <p>We reageren meestal binnen [1–2] werkdagen.</p>
      <h2>Direct hulp nodig?</h2>
      <p>
        Wij zijn geen hulpverleners. Voel je je onveilig, of wil je met iemand praten? Bel Veilig Thuis op{" "}
        <a href="tel:08002000">0800-2000</a> (gratis, 24/7). Bij acuut gevaar bel je{" "}
        <a href="tel:112">112</a>.
      </p>
    </TextPage>
  );
}
