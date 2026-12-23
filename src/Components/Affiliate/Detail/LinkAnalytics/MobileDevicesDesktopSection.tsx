import { Smartphone, Monitor, Tablet } from "lucide-react";
import type { useLinkAnalytics } from "@/Components/Affiliate/Detail/LinkAnalytics/hooks/useLinkAnalytics";
import type { AffiliateLink } from "@/types/affiliate";

type MobileDevicesDesktopSectionProps = Pick<ReturnType<typeof useLinkAnalytics>, "isLight"> & {
  link: AffiliateLink;
};

export default function MobileDevicesDesktopSection({ isLight, link }: MobileDevicesDesktopSectionProps) {
  return (
    <div className="space-y-3">
      <div>
        <div className="flex items-center justify-between text-xs mb-1">
          <span className={`flex items-center gap-1.5 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>
            <Smartphone className={`w-3.5 h-3.5 ${isLight ? "text-sky-600" : "text-sky-400"}`} />
            Mobile Devices
          </span>
          <span className={`font-bold font-mono ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
            {link.devicesBreakdown?.mobile || 65}%
          </span>
        </div>
        <div className={`w-full h-1.5 rounded-full overflow-hidden ${isLight ? "bg-slate-100" : "bg-dash-surface"}`}>
          <div
            className="h-full bg-sky-500 rounded-full"
            style={{ width: `${link.devicesBreakdown?.mobile || 65}%` }}
          ></div>
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between text-xs mb-1">
          <span className={`flex items-center gap-1.5 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>
            <Monitor className={`w-3.5 h-3.5 ${isLight ? "text-purple-600" : "text-purple-400"}`} />
            Desktop & Laptops
          </span>
          <span className={`font-bold font-mono ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
            {link.devicesBreakdown?.desktop || 28}%
          </span>
        </div>
        <div className={`w-full h-1.5 rounded-full overflow-hidden ${isLight ? "bg-slate-100" : "bg-dash-surface"}`}>
          <div
            className="h-full bg-purple-500 rounded-full"
            style={{ width: `${link.devicesBreakdown?.desktop || 28}%` }}
          ></div>
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between text-xs mb-1">
          <span className={`flex items-center gap-1.5 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>
            <Tablet className={`w-3.5 h-3.5 ${isLight ? "text-amber-600" : "text-amber-400"}`} />
            Tablets
          </span>
          <span className={`font-bold font-mono ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
            {link.devicesBreakdown?.tablet || 7}%
          </span>
        </div>
        <div className={`w-full h-1.5 rounded-full overflow-hidden ${isLight ? "bg-slate-100" : "bg-dash-surface"}`}>
          <div
            className="h-full bg-amber-500 rounded-full"
            style={{ width: `${link.devicesBreakdown?.tablet || 7}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
}
