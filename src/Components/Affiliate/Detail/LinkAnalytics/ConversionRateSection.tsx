import { Percent } from "lucide-react";
import type { useLinkAnalytics } from "@/Components/Affiliate/Detail/LinkAnalytics/hooks/useLinkAnalytics";
import type { AffiliateLink } from "@/types/affiliate";

type ConversionRateSectionProps = Pick<ReturnType<typeof useLinkAnalytics>, "isLight"> & {
  link: AffiliateLink;
};

export default function ConversionRateSection({ isLight, link }: ConversionRateSectionProps) {
  return (
    <div className={`p-4 rounded-3xl border shadow-xs space-y-1 ${
          isLight ? "bg-white border-slate-200" : "bg-dash-card border-dash-border"
        }`}>
      <div className={`w-8 h-8 rounded-xl flex items-center justify-center mb-2 ${
            isLight ? "bg-amber-50 text-amber-600" : "bg-amber-500/15 text-amber-400"
          }`}>
        <Percent className="w-4 h-4" />
      </div>
      <span className={`text-xs block ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
        Conversion Rate
      </span>
      <span className={`text-lg font-black font-mono block ${
            isLight ? "text-slate-900" : "text-dash-text-primary"
          }`}>
        {link.conversionRate || "0.00%"}
      </span>
    </div>
  );
}
