import type { Metadata } from "next";
import Quiz from "./Quiz";

export const metadata: Metadata = {
  title: "De check | narcismecheck.nl",
  robots: { index: false },
};

export default function QuizPage() {
  return <Quiz />;
}
