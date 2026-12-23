"use client";

import { CONSENT_TEXT } from "@/data/ConsentBanner/consentBanner.data";
import { useConsentStore } from "@/stores/consent.store";

export default function CookieSettingsButton() {
  const reopen = useConsentStore((state) => state.reopen);
  return (
    <button type="button" onClick={reopen} className="min-h-11 cursor-pointer px-3 text-sm font-light text-gray-600 underline underline-offset-2 hover:text-secondary">
      {CONSENT_TEXT.settings}
    </button>
  );
}
