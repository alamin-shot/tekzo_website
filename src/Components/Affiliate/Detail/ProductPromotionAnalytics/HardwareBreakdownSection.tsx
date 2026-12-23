import { Smartphone, Monitor, Tablet } from "lucide-react";
import type { useProductPromotionAnalytics } from "@/Components/Affiliate/Detail/ProductPromotionAnalytics/hooks/useProductPromotionAnalytics";
import type { DeviceBreakdown } from "@/types/affiliate";

type HardwareBreakdownSectionProps = Pick<ReturnType<typeof useProductPromotionAnalytics>, "isLight"> & {
  devices: DeviceBreakdown;
};

export default function HardwareBreakdownSection({ isLight, devices }: HardwareBreakdownSectionProps) {
  return (
    <div className={`rounded-3xl border p-5 space-y-4 ${
            isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-sm"
          }`}>
      <div className="flex items-center justify-between">
        <h4 className={`font-bold text-sm ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
          Device / Hardware
        </h4>
        <Smartphone className={`w-4 h-4 ${isLight ? "text-sky-600" : "text-sky-400"}`} />
      </div>

      <div className="space-y-3">
        {/* Mobile */}
        <div>
          <div className="flex items-center justify-between text-xs mb-1">
            <span className={`flex items-center gap-1.5 ${isLight ? "text-slate-600" : "text-dash-text-secondary"}`}>
              <Smartphone className={`w-3.5 h-3.5 ${isLight ? "text-sky-600" : "text-sky-400"}`} />
              <span>Mobile Phone</span>
            </span>
            <span className={`font-mono font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
              {devices.mobile}%
            </span>
          </div>
          <div className={`w-full h-2 rounded-full overflow-hidden ${isLight ? "bg-slate-100" : "bg-dash-surface"}`}>
            <div
              className="h-full bg-sky-500 rounded-full"
              style={{ width: `${devices.mobile}%` }}
            />
          </div>
        </div>

        {/* Desktop */}
        <div>
          <div className="flex items-center justify-between text-xs mb-1">
            <span className={`flex items-center gap-1.5 ${isLight ? "text-slate-600" : "text-dash-text-secondary"}`}>
              <Monitor className={`w-3.5 h-3.5 ${isLight ? "text-indigo-600" : "text-indigo-400"}`} />
              <span>Desktop / Laptop</span>
            </span>
            <span className={`font-mono font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
              {devices.desktop}%
            </span>
          </div>
          <div className={`w-full h-2 rounded-full overflow-hidden ${isLight ? "bg-slate-100" : "bg-dash-surface"}`}>
            <div
              className="h-full bg-indigo-500 rounded-full"
              style={{ width: `${devices.desktop}%` }}
            />
          </div>
        </div>

        {/* Tablet */}
        <div>
          <div className="flex items-center justify-between text-xs mb-1">
            <span className={`flex items-center gap-1.5 ${isLight ? "text-slate-600" : "text-dash-text-secondary"}`}>
              <Tablet className={`w-3.5 h-3.5 ${isLight ? "text-purple-600" : "text-purple-400"}`} />
              <span>Tablet</span>
            </span>
            <span className={`font-mono font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
              {devices.tablet}%
            </span>
          </div>
          <div className={`w-full h-2 rounded-full overflow-hidden ${isLight ? "bg-slate-100" : "bg-dash-surface"}`}>
            <div
              className="h-full bg-purple-500 rounded-full"
              style={{ width: `${devices.tablet}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
