import { CONSENT_TEXT as text } from "@/data/ConsentBanner/consentBanner.data";
import type { ConsentSavedProps } from "@/types/components/ConsentBanner/consentBanner.types";

// The same thank-you for both answers. The empty status element is there from
// the start, because screen readers only announce a change inside one.
export default function ConsentSaved({ isSaved }: ConsentSavedProps) {
  return (
    <div role="status" className={`pointer-events-none absolute inset-x-0 bottom-0 flex h-14 items-center gap-3 px-3 transition-[opacity,translate] duration-300 ease-out motion-reduce:transition-none ${isSaved ? "opacity-100" : "translate-y-2 opacity-0"}`}>
      {isSaved && (
        <>
          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-secondary text-white transition-[scale] duration-500 ease-[cubic-bezier(.34,1.56,.64,1)] starting:scale-50 motion-reduce:transition-none">
            <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" className="size-4">
              <path d="M5 12.5l4.5 4.5L19 7.5" pathLength={1} strokeDasharray={1} className="transition-[stroke-dashoffset] delay-150 duration-400 ease-out [stroke-dashoffset:0] starting:[stroke-dashoffset:1] motion-reduce:transition-none" />
            </svg>
          </span>
          <p className="text-xs leading-4 text-gray-700">
            <span className="block font-medium text-gray-900">{text.saved.title}</span>
            {text.saved.hint}
          </p>
        </>
      )}
    </div>
  );
}
