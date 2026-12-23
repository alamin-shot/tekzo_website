import { ShieldCheck, BatteryCharging, Sparkles, Award } from "lucide-react";
import { nodeOf } from "@/lib/render";

interface TrustHighlightsStripSectionProps {
  title: unknown;
}

export default function TrustHighlightsStripSection({ title }: TrustHighlightsStripSectionProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 lg:gap-4 mb-6">
      <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-gray-200/80 shadow-xs">
        <ShieldCheck className="w-5 h-5 text-secondary shrink-0" />
        <div className="min-w-0">
          <p className="text-xs font-bold text-gray-900 truncate">32-Point Inspection</p>
          <p className="text-[11px] text-gray-500 truncate">Genuine {nodeOf(title)}</p>
        </div>
      </div>

      <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-gray-200/80 shadow-xs">
        <BatteryCharging className="w-5 h-5 text-emerald-600 shrink-0" />
        <div className="min-w-0">
          <p className="text-xs font-bold text-gray-900 truncate">85%+ Battery</p>
          <p className="text-[11px] text-gray-500 truncate">Peak Performance</p>
        </div>
      </div>

      <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-gray-200/80 shadow-xs">
        <Sparkles className="w-5 h-5 text-amber-500 shrink-0" />
        <div className="min-w-0">
          <p className="text-xs font-bold text-gray-900 truncate">Certified Grade A+</p>
          <p className="text-[11px] text-gray-500 truncate">Pristine Condition</p>
        </div>
      </div>

      <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-gray-200/80 shadow-xs">
        <Award className="w-5 h-5 text-rose-500 shrink-0" />
        <div className="min-w-0">
          <p className="text-xs font-bold text-gray-900 truncate">Replacement Warranty</p>
          <p className="text-[11px] text-gray-500 truncate">Official Service</p>
        </div>
      </div>
    </div>
  );
}
