import TrafficSourcesTable from "@/Components/Affiliate/Detail/LinkAnalytics/TrafficSourcesTable";
import MobileDevicesDesktopSection from "@/Components/Affiliate/Detail/LinkAnalytics/MobileDevicesDesktopSection";
import { MapPin } from "lucide-react";
import type { useLinkAnalytics } from "@/Components/Affiliate/Detail/LinkAnalytics/hooks/useLinkAnalytics";
import type { AffiliateLink } from "@/types/affiliate";

type TrafficSourceAttributionTableProps = Pick<ReturnType<typeof useLinkAnalytics>, "isLight"> & {
  link: AffiliateLink;
};

export default function TrafficSourceAttributionTable({ isLight, link }: TrafficSourceAttributionTableProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
      {/* Traffic Sources Table */}
      <TrafficSourcesTable isLight={isLight} link={link} />

      {/* Hardware & Geographic Breakdown */}
      <div className={`rounded-3xl border p-6 shadow-xs space-y-4 flex flex-col justify-between ${
          isLight ? "bg-white border-slate-200" : "bg-dash-card border-dash-border"
        }`}>
        <div>
          <h3 className={`text-sm font-black mb-3 ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
            Hardware & Visitor Tech
          </h3>

          <MobileDevicesDesktopSection isLight={isLight} link={link} />

          {/* Geographic Split */}
          <div className={`mt-5 pt-4 border-t ${isLight ? "border-slate-100" : "border-dash-border"}`}>
            <div className={`flex items-center gap-1.5 text-xs font-bold mb-2 ${
                isLight ? "text-slate-900" : "text-dash-text-primary"
              }`}>
              <MapPin className={`w-3.5 h-3.5 ${isLight ? "text-rose-600" : "text-rose-400"}`} />
              <span>Top Regional Traffic</span>
            </div>
            <div className="space-y-1 text-xs">
              {(link.geoBreakdown || []).slice(0, 4).map((geo) => (
                <div
                  key={geo.city}
                  className={`flex items-center justify-between text-[11px] ${
                      isLight ? "text-slate-600" : "text-dash-text-secondary"
                    }`}
                >
                  <span>{geo.city}</span>
                  <span className={`font-mono font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                    {geo.percentage || `${geo.count} clicks`}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className={`pt-3 border-t text-[10px] ${
            isLight ? "border-slate-100 text-slate-400" : "border-dash-border/60 text-dash-text-muted"
          }`}>
          Attribution Model: Last-Touch Non-Direct
        </div>
      </div>
    </div>
  );
}
