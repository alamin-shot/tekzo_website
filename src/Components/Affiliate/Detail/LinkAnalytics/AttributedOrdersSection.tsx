import { ShoppingBag } from "lucide-react";
import type { useLinkAnalytics } from "@/Components/Affiliate/Detail/LinkAnalytics/hooks/useLinkAnalytics";
import type { AffiliateLink } from "@/types/affiliate";

type AttributedOrdersSectionProps = Pick<ReturnType<typeof useLinkAnalytics>, "isLight"> & {
  link: AffiliateLink;
};

export default function AttributedOrdersSection({ isLight, link }: AttributedOrdersSectionProps) {
  return (
    <div className={`p-4 rounded-3xl border shadow-xs space-y-1 ${
          isLight ? "bg-white border-slate-200" : "bg-dash-card border-dash-border"
        }`}>
      <div className={`w-8 h-8 rounded-xl flex items-center justify-center mb-2 ${
            isLight ? "bg-emerald-50 text-emerald-600" : "bg-emerald-500/15 text-emerald-400"
          }`}>
        <ShoppingBag className="w-4 h-4" />
      </div>
      <span className={`text-xs block ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
        Attributed Orders
      </span>
      <span className={`text-lg font-black font-mono block ${
            isLight ? "text-emerald-700" : "text-emerald-400"
          }`}>
        {link.ordersCount}
      </span>
    </div>
  );
}
