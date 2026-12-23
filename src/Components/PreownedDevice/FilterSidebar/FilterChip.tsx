import type { FilterChipProps } from "@/types/props/product";
import { nodeOf } from "@/lib/render";
import { X } from "lucide-react";

// --- Sub-components ---

export function FilterChip({ label, onRemove }: FilterChipProps) {
  return (
    <span className="inline-flex items-center gap-1.5 pl-3 pr-1.5 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-[11px] font-medium">
      {nodeOf(label)}
      <button
        onClick={onRemove}
        className="w-4 h-4 rounded-full bg-secondary text-white flex items-center justify-center transition-transform hover:scale-110 active:scale-95 cursor-pointer shrink-0"
      >
        <X size={10} strokeWidth={3} />
      </button>
    </span>
  );
}
