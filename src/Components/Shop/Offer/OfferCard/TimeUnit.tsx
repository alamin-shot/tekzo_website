import type { TimeUnitProps } from "@/types/props/offer";

export function TimeUnit({ value, label }: TimeUnitProps) {
  return (
    <div className="flex flex-col items-center flex-1 min-w-0">
      {/* Replaced fixed px/min-w with fluid padding and width sizing */}
      <div className="border border-gray-300 rounded-lg py-1.5 w-full text-center bg-gray-50/50">
        <span className="text-xl sm:text-2xl font-bold text-gray-900 tabular-nums leading-none block truncate">
          {String(value).padStart(2, "0")}
        </span>
      </div>
      <span className="text-[10px] sm:text-[11px] text-gray-500 mt-1 uppercase tracking-wide font-medium truncate w-full text-center">
        {label}
      </span>
    </div>
  );
}
