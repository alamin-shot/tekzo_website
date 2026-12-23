import Image from "next/image";
import { X } from "lucide-react";
import type { CareSelection } from "@/types/props/product";

interface HeaderProps {
  hasActiveCare: boolean;
  onCareSelect: ((care: CareSelection) => void) | undefined;
}

export default function Header({ hasActiveCare, onCareSelect }: HeaderProps) {
  return (
    <div className="flex items-center justify-between gap-2.5 mb-2 lg:mb-1.5 2xl:mb-2.5 shrink-0">
      <div className="shrink-0 flex items-center">
        <Image src="/product-details/tekzo-care.webp" alt="TEKZO Care" width={160} height={52} className="h-6 sm:h-7 2xl:h-8 w-auto object-contain drop-shadow-xs" />
      </div>

      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        <span className="text-xs sm:text-sm 2xl:text-base font-bold text-gray-900 tracking-tight whitespace-nowrap">TEKZO Care</span>

        {hasActiveCare && (
          <button
            type="button"
            onClick={() => onCareSelect?.(null)}
            className="text-[10px] sm:text-xs text-gray-500 hover:text-red-500 flex items-center gap-1 font-medium transition-colors cursor-pointer select-none"
            title="Deselect"
            aria-label="Deselect"
          >
            <X className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>Remove</span>
          </button>
        )}
      </div>
    </div>
  );
}
