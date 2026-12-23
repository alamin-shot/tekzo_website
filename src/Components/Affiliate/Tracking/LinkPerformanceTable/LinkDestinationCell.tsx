import { Package, Globe } from "lucide-react";
import type { useLinkPerformanceTable } from "@/Components/Affiliate/Tracking/LinkPerformanceTable/hooks/useLinkPerformanceTable";
import type { AffiliateLink } from "@/types/affiliate";

type LinkDestinationCellProps = Pick<ReturnType<typeof useLinkPerformanceTable>, "isLight"> & {
  link: AffiliateLink;
};

export default function LinkDestinationCell({ isLight, link }: LinkDestinationCellProps) {
  return (
    <td className="py-3.5 px-4 min-w-[220px]">
      <div className="flex items-start gap-2.5">
        <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5 ${
                          isLight ? "bg-sky-50 text-sky-600 border border-sky-200" : "bg-sky-500/10 text-sky-400"
                        }`}>
          {link.destinationType === "product" ? (
            <Package className="w-4 h-4" />
          ) : (
            <Globe className="w-4 h-4" />
          )}
        </div>
        <div className="min-w-0">
          <div className={`font-bold truncate ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
            {link.title}
          </div>
          <div className="flex items-center gap-2 mt-0.5">
            <span className={`font-mono text-[10px] px-1.5 py-0.5 rounded-md border ${
                              isLight ? "text-sky-700 bg-sky-50 border-sky-200" : "text-sky-400 bg-sky-500/10 border-sky-500/20"
                            }`}>
              /go/{link.linkCode}
            </span>
            <span className={`text-[10px] ${isLight ? "text-slate-400" : "text-dash-text-muted"}`}>
              {link.createdAt}
            </span>
          </div>
        </div>
      </div>
    </td>
  );
}
