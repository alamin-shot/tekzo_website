import LinkDestinationCell from "@/Components/Affiliate/Tracking/LinkPerformanceTable/LinkDestinationCell";
import StatusCell from "@/Components/Affiliate/Tracking/LinkPerformanceTable/StatusCell";
import Actions from "@/Components/Affiliate/Tracking/LinkPerformanceTable/Actions";
import type { AffiliateLink } from "@/types/affiliate";
import type { useLinkPerformanceTable } from "@/Components/Affiliate/Tracking/LinkPerformanceTable/hooks/useLinkPerformanceTable";

type LinkPerformanceRowProps = Pick<
  ReturnType<typeof useLinkPerformanceTable>,
  | "isLight" | "toggleLinkStatus" | "handleCopyLink" | "deleteLink"
> & {
  link: AffiliateLink;
  sourceInfo: { bg: string; label: string; };
  uniqueRatio: number;
  isCopied: boolean;
};

export default function LinkPerformanceRow({
  link,
  isLight,
  sourceInfo,
  uniqueRatio,
  toggleLinkStatus,
  handleCopyLink,
  isCopied,
  deleteLink,
}: LinkPerformanceRowProps) {
  return (
    <tr
      className={`transition group ${isLight ? "hover:bg-slate-50/80" : "hover:bg-dash-card-hover/40"}`}
    >
      {/* Link & Destination */}
      <LinkDestinationCell isLight={isLight} link={link} />

      {/* Source & Campaign */}
      <td className="py-3.5 px-3 min-w-[130px]">
        <div className="space-y-1">
          <span
            className={`inline-block px-2 py-0.5 rounded-lg text-[10px] font-bold border ${sourceInfo.bg}`}
          >
            {sourceInfo.label}
          </span>
          {link.campaignName && (
            <div className={`text-[10px] font-mono truncate ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
              #{link.campaignName}
            </div>
          )}
        </div>
      </td>

      {/* Clicks & Unique Devices */}
      <td className="py-3.5 px-3 text-right whitespace-nowrap">
        <div className={`font-mono font-bold text-xs ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
          {link.totalClicks.toLocaleString()}
        </div>
        <div className={`text-[10px] flex items-center justify-end gap-1 mt-0.5 ${
                        isLight ? "text-slate-500" : "text-dash-text-muted"
                      }`}>
          <span>{link.uniqueVisitors.toLocaleString()} unique</span>
          <span className={isLight ? "text-purple-600 font-semibold" : "text-purple-400"}>({uniqueRatio}%)</span>
        </div>
      </td>

      {/* Conversions & CR% */}
      <td className="py-3.5 px-3 text-right whitespace-nowrap">
        <div className={`font-bold text-xs ${isLight ? "text-emerald-700" : "text-emerald-400"}`}>
          {link.ordersCount} {link.ordersCount === 1 ? "order" : "orders"}
        </div>
        <div className={`text-[10px] font-semibold mt-0.5 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
          CR: {link.conversionRate || "0.00%"}
        </div>
      </td>

      {/* Sales & Commission */}
      <td className="py-3.5 px-3 text-right whitespace-nowrap">
        <div className={`font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
          ৳{link.totalCommission.toLocaleString()}
        </div>
        <div className={`text-[10px] mt-0.5 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
          Gross: ৳{link.totalSales.toLocaleString()}
        </div>
      </td>

      {/* Status */}
      <StatusCell
        toggleLinkStatus={toggleLinkStatus}
        link={link}
        isLight={isLight}
      />

      {/* Actions */}
      <Actions
        handleCopyLink={handleCopyLink}
        link={link}
        isLight={isLight}
        isCopied={isCopied}
        deleteLink={deleteLink}
      />
    </tr>
  );
}
