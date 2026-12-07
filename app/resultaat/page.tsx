import type { Metadata } from "next";
import Result from "./Result";

export const metadata: Metadata = {
  title: "Jouw resultaat | narcismecheck.nl",
  robots: { index: false },
};

export default function ResultaatPage() {
  return <Result />;
}
