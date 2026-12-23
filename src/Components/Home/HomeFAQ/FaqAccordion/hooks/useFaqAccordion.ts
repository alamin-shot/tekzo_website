import { useState } from "react";

export function useFaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return { openIndex, setOpenIndex };
}
