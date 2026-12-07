"use client";

import { useEffect } from "react";
import { clearAll } from "@/lib/storage";

/** Wist de quizantwoorden en het e-mailadres uit de browser na een geslaagde betaling. */
export default function ClearProgress({ enabled }: { enabled: boolean }) {
  useEffect(() => {
    if (enabled) clearAll();
  }, [enabled]);
  return null;
}
