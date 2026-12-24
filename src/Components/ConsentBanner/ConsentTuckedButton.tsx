import { Cookie } from "lucide-react";
import { CONSENT_TEXT as text } from "@/data/ConsentBanner/consentBanner.data";
import type { ConsentTuckedButtonProps } from "@/types/components/ConsentBanner/consentBanner.types";

// The small button that an ignored question rolls up into.
export default function ConsentTuckedButton({ isTucked, onOpen }: ConsentTuckedButtonProps) {
  return (
    <button
      type="button"
      inert={!isTucked}
      aria-label={text.openTucked}
      onClick={onOpen}
      className={`absolute bottom-1 left-1 grid size-12 cursor-pointer place-items-center rounded-full text-secondary transition-opacity duration-300 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-secondary motion-reduce:transition-none ${isTucked ? "opacity-100" : "invisible opacity-0"}`}
    >
      <Cookie aria-hidden className={`size-6 transition-[rotate,translate] duration-600 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none ${isTucked ? "" : "translate-x-10 rotate-180"}`} />
    </button>
  );
}
