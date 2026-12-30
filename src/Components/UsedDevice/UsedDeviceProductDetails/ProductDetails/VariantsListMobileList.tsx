import { Layers } from "lucide-react";
import { nodeOf, idKey, str } from "@/lib/render";
import { batteryLabel } from "@/helpers/batteryLabel";
import { mapOpt, rec, lowerOpt } from "@/lib/json";
import type { JsonRecord } from "@/types/json";

interface VariantsListMobileListProps {
  sv: JsonRecord | undefined;
  pd: JsonRecord | undefined;
}

export default function VariantsListMobileList({ sv, pd }: VariantsListMobileListProps) {
  return (
    <div className="bg-gray-200 lg:shadow-sm z-10 rounded-xl p-4 lg:p-3 2xl:p-4 lg:hidden flex flex-col gap-2">
      <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-gray-300/70 shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-5 h-5 rounded-md bg-secondary/15 text-secondary flex items-center justify-center shrink-0">
            <Layers className="w-3.5 h-3.5 text-secondary stroke-[2.2]" />
          </div>
          <span className="text-xs font-bold text-gray-900 tracking-tight whitespace-nowrap">
            Variant Information
          </span>
        </div>
        {nodeOf(sv?.attribute_value && (
          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-secondary/10 text-secondary truncate max-w-[140px]">
            {nodeOf(sv.attribute_value)}
          </span>
        ))}
      </div>

      <div className="flex flex-col gap-2 overflow-y-auto max-h-[220px] *:shadow-sm">
        {nodeOf(pd?.battery_health && (
          <div className="text-left px-4 py-3 text-sm font-medium rounded-lg bg-slate-50 border border-slate-100 text-slate-800 break-all flex items-center">
            <span className="font-semibold text-slate-700 mr-1">Battery Health:</span>
            <span>{batteryLabel(pd?.battery_health)}</span>
          </div>
        ))}

        {nodeOf(pd?.charging_time && (
          <div className="text-left px-4 py-3 text-sm font-medium rounded-lg bg-slate-50 border border-slate-100 text-slate-800 break-all flex items-center">
            <span className="font-semibold text-slate-700 mr-1">Cycle Count:</span>
            <span>{nodeOf(pd?.charging_time)}</span>
          </div>
        ))}

        {nodeOf(pd?.is_box && (
          <div className="text-left px-4 py-3 text-sm font-medium rounded-lg bg-slate-50 border border-slate-100 text-slate-800 break-all flex items-center">
            <span className="font-semibold text-slate-700">Original Box Available</span>
          </div>
        ))}

        {mapOpt(pd?.variants, (item) => (
          <div key={idKey(item)} className="text-left px-4 py-3 text-sm font-medium rounded-lg bg-slate-50 border border-slate-100 text-slate-800 break-all flex items-center justify-between">
            <div className="flex items-center">
              <span className="font-semibold text-slate-700 capitalize mr-1">{nodeOf(rec(item)?.name)}:</span>
              <span>{nodeOf(rec(item)?.value)}</span>
            </div>

            {/* If the variant is a color, this renders the small color preview box from the image */}
            {nodeOf(lowerOpt(rec(item)?.name) === "color" && rec(item)?.color_code && (
              <span className="w-4 h-4 rounded shadow-sm border border-gray-300 inline-block ml-2" style={{ backgroundColor: str(rec(item)?.color_code) }} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
