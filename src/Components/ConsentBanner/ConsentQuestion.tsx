import { ChevronUp } from "lucide-react";
import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";
import { CONSENT_TEXT as text } from "@/data/ConsentBanner/consentBanner.data";
import type { ConsentQuestionProps } from "@/types/components/ConsentBanner/consentBanner.types";

// Both answers look the same on purpose: neither may be pushed.
const BUTTON = "min-h-11 min-w-18 flex-1 cursor-pointer rounded-full bg-secondary px-3 text-[13px] font-medium text-white transition-[opacity,scale] duration-200 hover:opacity-90 active:scale-95 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white motion-reduce:transition-none @sm:min-w-22";

export default function ConsentQuestion({ choice, isActive, isShown, isExpanded, onToggle, onAnswer }: ConsentQuestionProps) {
  return (
    <div inert={!isActive} className={`duration-300 motion-reduce:transition-none ${isShown ? "transition-opacity" : "invisible opacity-0 transition-[opacity,visibility]"}`}>
      <div className={`grid transition-[grid-template-rows] duration-400 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none ${isExpanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div id="cookie-details" inert={!isExpanded} className="min-h-0 overflow-hidden">
          <p className="px-5 pt-4 pb-1.5 text-xs leading-relaxed text-gray-700">
            {text.message}{" "}
            <PreFetchLink href={text.policy.href} prefetch={false} className="text-secondary underline underline-offset-2">
              {text.policy.label}
            </PreFetchLink>
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-1.5 p-1.5 @[15rem]:flex-row @[15rem]:items-center">
        <button
          type="button"
          aria-expanded={isExpanded}
          aria-controls="cookie-details"
          onClick={onToggle}
          className="min-h-11 min-w-0 flex-1 cursor-pointer rounded-full ps-3 text-start text-xs leading-4 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-secondary @sm:text-[13px]"
        >
          <span className="block font-medium text-gray-900">{choice ? text.current[choice] : text.question}</span>
          <span className="flex items-center gap-0.5 whitespace-nowrap text-secondary">
            {text.purpose}
            <ChevronUp aria-hidden className={`size-3.5 shrink-0 transition-[rotate] duration-300 motion-reduce:transition-none ${isExpanded ? "rotate-180" : ""}`} />
          </span>
        </button>
        <div className="flex shrink-0 gap-1">
          <button type="button" onClick={() => onAnswer("declined")} className={BUTTON}>{text.decline}</button>
          <button type="button" onClick={() => onAnswer("accepted")} className={BUTTON}>{text.accept}</button>
        </div>
      </div>
    </div>
  );
}
