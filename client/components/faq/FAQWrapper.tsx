"use client";

import FAQ from "./FAQ";
import { useShouldShowFAQ } from "./hooks/useShouldShowFAQ";

export default function FAQWrapper() {
  const shouldShowFAQ = useShouldShowFAQ();

  if (!shouldShowFAQ) {
    return null;
  }

  return <FAQ />;
}
