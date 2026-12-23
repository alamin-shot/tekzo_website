import type { VariantBadgesProps } from "@/types/props/dashboard";
import { lengthStrict, mapList, fieldsOf } from "@/lib/json";
import { idKey, nodeOf } from "@/lib/render";

export function VariantBadges({ variants }: VariantBadgesProps) {
  if (!variants || lengthStrict(variants) === 0) return null;
  return (
    <div className="flex flex-wrap gap-1.5 mt-2">
      {mapList(variants, (v) => (
        <span
          key={idKey(v)}
          className="text-[10px] bg-slate-100 dark:bg-white/[0.06] text-slate-600 dark:text-slate-300 px-2 py-0.5 rounded-md font-medium"
        >
          {nodeOf(fieldsOf(v).name)}: <span className="font-bold text-slate-900 dark:text-white">{nodeOf(fieldsOf(v).value)}</span>
        </span>
      ))}
    </div>
  );
}
