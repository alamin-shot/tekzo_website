import { useState } from "react";
import type { ClaimLanguage } from "@/types/props/content";
import { translations } from "@/Components/Claim/HowToClaimClient/howToClaimClient.data";

export function useHowToClaimClient() {
  const [language, setLanguage] = useState<ClaimLanguage>("en");
  const t = translations[language];

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "bn" : "en");
  };

  return { t, toggleLanguage, language };
}
