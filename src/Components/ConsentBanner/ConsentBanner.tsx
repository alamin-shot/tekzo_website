"use client";

import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";
import { CONSENT_TEXT as text } from "@/data/ConsentBanner/consentBanner.data";
import { useConsentBanner } from "@/hooks/ConsentBanner/useConsentBanner";

// Both answers look the same on purpose: neither may be pushed.
const BUTTON = "min-h-11 flex-1 cursor-pointer rounded-full bg-secondary px-5 text-sm font-medium text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary";

// Sits above the bottom navigation and the product page's buy bar, and leaves
// the column of the WhatsApp and cart buttons free. It stays below every menu
// and popup; the lowest of those use z-50.
export default function ConsentBanner() {
  const { bannerRef, choice, isOpen, answer, onKeyDown } = useConsentBanner();
  if (!isOpen) return null;

  return (
    <section
      ref={bannerRef}
      aria-label={text.label}
      tabIndex={-1}
      onKeyDown={onKeyDown}
      className="@container fixed bottom-28 start-3 end-24 z-49 outline-none transition-[opacity,translate] duration-300 ease-out starting:translate-y-3 starting:opacity-0 motion-reduce:transition-none lg:inset-x-0 lg:bottom-24 lg:mx-auto lg:max-w-3xl"
    >
      <div className="flex flex-col gap-3 rounded-2xl border border-gray-200 bg-white p-4 shadow-lg @xl:flex-row @xl:items-center @xl:gap-6">
        <p className="text-xs leading-relaxed text-gray-700 @xl:text-sm">
          {choice && <strong className="font-medium">{text.current[choice]} </strong>}
          {text.message}{" "}
          <PreFetchLink href={text.policy.href} prefetch={false} className="text-secondary underline underline-offset-2">
            {text.policy.label}
          </PreFetchLink>
        </p>
        <div className="flex shrink-0 gap-2">
          <button type="button" onClick={() => answer("declined")} className={BUTTON}>{text.decline}</button>
          <button type="button" onClick={() => answer("accepted")} className={BUTTON}>{text.accept}</button>
        </div>
      </div>
    </section>
  );
}
