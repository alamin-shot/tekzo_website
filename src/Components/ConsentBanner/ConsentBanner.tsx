"use client";

import ConsentQuestion from "@/Components/ConsentBanner/ConsentQuestion";
import ConsentSaved from "@/Components/ConsentBanner/ConsentSaved";
import ConsentTuckedButton from "@/Components/ConsentBanner/ConsentTuckedButton";
import { CONSENT_TEXT as text } from "@/data/ConsentBanner/consentBanner.data";
import { useConsentBanner } from "@/hooks/ConsentBanner/useConsentBanner";

// Level with the WhatsApp button and left of it; higher on product pages, above
// the buy bar. It stays below every menu and popup; the lowest of those use z-50.
const PLACE = "fixed start-3 end-20 z-49 sm:end-auto sm:w-96 lg:start-7 lg:bottom-24";

// The shadow is a filter, so it follows the shape while the bar rolls up.
const LOOK = "pointer-events-none outline-none [filter:drop-shadow(0_0_1px_rgb(15_23_42/0.3))_drop-shadow(0_8px_18px_rgb(15_23_42/0.16))]";
const SLIDE = "transition-[opacity,translate] duration-500 ease-[cubic-bezier(.22,1,.36,1)] starting:translate-y-6 starting:opacity-0 motion-reduce:transition-none data-[view=closed]:invisible data-[view=closed]:translate-y-6 data-[view=closed]:opacity-0 data-[view=closed]:transition-[opacity,translate,visibility] data-[view=closed]:duration-300";

// Rolling up only moves this edge: the bar keeps its size, so nothing is laid
// out again, and the part that is cut off lets taps through to the page.
const EDGE = "pointer-events-auto relative bg-white transition-[clip-path] duration-600 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none [clip-path:inset(0_0_0_0_round_1.75rem)] group-data-[view=tucked]/cookie:[clip-path:inset(calc(100%_-_3.25rem)_calc(100%_-_3.25rem)_0.25rem_0.25rem_round_1.5rem)]";

export default function ConsentBanner() {
  const { bannerRef, choice, view, isSaved, isExpanded, isProductPage, holdProps, answer, onKeyDown, reopen, toggleDetails } = useConsentBanner();
  if (view === "none") return null;

  return (
    <section
      ref={bannerRef}
      aria-label={text.label}
      tabIndex={-1}
      data-view={view}
      onKeyDown={onKeyDown}
      {...holdProps}
      className={`group/cookie @container ${PLACE} ${isProductPage ? "bottom-28" : "bottom-20"} ${LOOK} ${SLIDE}`}
    >
      <div className={EDGE}>
        <ConsentQuestion choice={choice} isActive={view === "open" && !isSaved} isShown={view !== "tucked" && !isSaved} isExpanded={isExpanded} onToggle={toggleDetails} onAnswer={answer} />
        <ConsentSaved isSaved={isSaved} />
        <ConsentTuckedButton isTucked={view === "tucked"} onOpen={reopen} />
      </div>
    </section>
  );
}
