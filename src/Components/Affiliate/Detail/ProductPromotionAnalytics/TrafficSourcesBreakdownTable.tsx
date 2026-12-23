import TrafficSourcesTable from "@/Components/Affiliate/Detail/ProductPromotionAnalytics/TrafficSourcesTable";
import HardwareBreakdownSection from "@/Components/Affiliate/Detail/ProductPromotionAnalytics/HardwareBreakdownSection";
import { MapPin } from "lucide-react";
import type { useProductPromotionAnalytics } from "@/Components/Affiliate/Detail/ProductPromotionAnalytics/hooks/useProductPromotionAnalytics";
import type {
  PromotedSourceRow,
  DeviceBreakdown,
  GeoBreakdownRow,
} from "@/types/affiliate";

type TrafficSourcesBreakdownTableProps = Pick<ReturnType<typeof useProductPromotionAnalytics>, "isLight"> & {
  sources: PromotedSourceRow[];
  devices: DeviceBreakdown;
  geos: GeoBreakdownRow[];
};

export default function TrafficSourcesBreakdownTable({ isLight, sources, devices, geos }: TrafficSourcesBreakdownTableProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Traffic Sources Table & Visualizer */}
      <TrafficSourcesTable isLight={isLight} sources={sources} />

      {/* Hardware & Geographic Breakdown */}
      <div className="space-y-6">
        {/* Hardware Breakdown */}
        <HardwareBreakdownSection isLight={isLight} devices={devices} />

        {/* Geographic Breakdown */}
        <div className={`rounded-3xl border p-5 space-y-3 ${
            isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-sm"
          }`}>
          <div className="flex items-center justify-between">
            <h4 className={`font-bold text-sm ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
              Geographic Location
            </h4>
            <MapPin className={`w-4 h-4 ${isLight ? "text-emerald-600" : "text-emerald-400"}`} />
          </div>

          <div className="space-y-2">
            {geos.map((geo, idx) => (
              <div
                key={idx}
                className={`flex items-center justify-between text-xs py-1 border-b last:border-0 ${
                    isLight ? "border-slate-100 text-slate-700" : "border-dash-border/40 text-dash-text-secondary"
                  }`}
              >
                <span className="font-medium">
                  {geo.city}
                </span>
                <div className="flex items-center gap-2">
                  <span className={`font-mono ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                    {geo.count} clicks
                  </span>
                  <span className={`font-mono font-bold ${isLight ? "text-emerald-700" : "text-emerald-400"}`}>
                    {geo.percentage}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
