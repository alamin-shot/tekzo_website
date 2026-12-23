import { Smartphone, MapPin } from "lucide-react";
import type { useDeviceBreakdownCard } from "@/Components/Affiliate/Tracking/DeviceBreakdownCard/hooks/useDeviceBreakdownCard";

type DeviceHardwareBreakdownSectionProps = Pick<
  ReturnType<typeof useDeviceBreakdownCard>,
  | "isLight" | "deviceStats"
>;

export default function DeviceHardwareBreakdownSection({ isLight, deviceStats }: DeviceHardwareBreakdownSectionProps) {
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
              isLight ? "bg-sky-50 text-sky-600" : "bg-sky-500/15 text-sky-400"
            }`}>
            <Smartphone className="w-4 h-4" />
          </div>
          <h4 className={`text-sm font-black ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
            Device & Hardware Breakdown
          </h4>
        </div>
        <span className={`text-[11px] font-bold ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
          Visitor Hardware
        </span>
      </div>
      <p className={`text-xs mb-4 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
        Device fingerprints detected from HTTP User-Agents on incoming referral clicks
      </p>

      {/* Device Cards */}
      <div className="grid grid-cols-3 gap-3">
        {deviceStats.map((d) => {
          const Icon = d.icon;
          return (
            <div
              key={d.name}
              className={`p-3 rounded-2xl border text-center space-y-2 ${
                  isLight ? "bg-slate-50 border-slate-200" : "bg-dash-surface border-dash-border"
                }`}
            >
              <div
                className={`w-9 h-9 rounded-xl mx-auto flex items-center justify-center ${d.color}`}
              >
                <Icon className="w-4 h-4" />
              </div>
              <div>
                <div className={`text-base font-black font-mono ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                  {d.percent}%
                </div>
                <div className={`text-[10px] font-semibold mt-0.5 truncate ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                  {d.name.split(" ")[0]}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Regional Top Locations */}
      <div className={`mt-4 p-3.5 rounded-2xl border space-y-2 ${
          isLight ? "bg-slate-50 border-slate-200" : "bg-dash-surface border-dash-border"
        }`}>
        <div className={`flex items-center gap-1.5 text-xs font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
          <MapPin className={`w-3.5 h-3.5 ${isLight ? "text-rose-600" : "text-rose-400"}`} />
          <span>Top Visitor Geographic Hubs</span>
        </div>
        <div className="grid grid-cols-2 gap-2 text-[11px]">
          <div className={`flex items-center justify-between ${isLight ? "text-slate-600" : "text-dash-text-secondary"}`}>
            <span>Dhaka Division</span>
            <span className={`font-mono font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>62.8%</span>
          </div>
          <div className={`flex items-center justify-between ${isLight ? "text-slate-600" : "text-dash-text-secondary"}`}>
            <span>Chittagong</span>
            <span className={`font-mono font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>19.2%</span>
          </div>
          <div className={`flex items-center justify-between ${isLight ? "text-slate-600" : "text-dash-text-secondary"}`}>
            <span>Sylhet</span>
            <span className={`font-mono font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>9.4%</span>
          </div>
          <div className={`flex items-center justify-between ${isLight ? "text-slate-600" : "text-dash-text-secondary"}`}>
            <span>Rajshahi & Khulna</span>
            <span className={`font-mono font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>8.6%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
