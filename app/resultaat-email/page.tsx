import type { Metadata } from "next";
import EmailForm from "./EmailForm";

export const metadata: Metadata = {
  title: "Je resultaat staat klaar | narcismecheck.nl",
  robots: { index: false },
};

export default function ResultaatEmailPage() {
  return <EmailForm />;
}
