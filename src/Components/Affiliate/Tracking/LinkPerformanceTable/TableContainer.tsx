import LinkPerformanceRow from "@/Components/Affiliate/Tracking/LinkPerformanceTable/LinkPerformanceRow";
import type { useLinkPerformanceTable } from "@/Components/Affiliate/Tracking/LinkPerformanceTable/hooks/useLinkPerformanceTable";

interface TableContainerProps {
  linkPerformanceTable: ReturnType<typeof useLinkPerformanceTable>;
}

export default function TableContainer({ linkPerformanceTable }: TableContainerProps) {
  const {
    isLight, filteredLinks, copiedId, getSourceBadge, toggleLinkStatus, handleCopyLink,
    deleteLink,
  } = linkPerformanceTable;

  return (
    <div className={`overflow-x-auto rounded-2xl border ${
        isLight ? "border-slate-200 bg-white" : "border-dash-border bg-dash-surface/40"
      }`}>
      <table className="w-full text-left border-collapse text-xs">
        <thead>
          <tr className={`border-b text-[11px] font-bold uppercase tracking-wider ${
              isLight ? "border-slate-200 bg-slate-50 text-slate-500" : "border-dash-border bg-dash-surface/80 text-dash-text-muted"
            }`}>
            <th className="py-3 px-4">Link & Destination</th>
            <th className="py-3 px-3">Traffic Source</th>
            <th className="py-3 px-3 text-right">Clicks / Unique</th>
            <th className="py-3 px-3 text-right">Orders / CR%</th>
            <th className="py-3 px-3 text-right">Sales / Commission</th>
            <th className="py-3 px-3 text-center">Status</th>
            <th className="py-3 px-4 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className={`divide-y ${isLight ? "divide-slate-100" : "divide-dash-border/60"}`}>
          {filteredLinks.length === 0 ? (
            <tr>
              <td colSpan={7} className={`py-10 text-center ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                No tracking links match your search or filter criteria.
              </td>
            </tr>
          ) : (
            filteredLinks.map((link) => {
              const isCopied = copiedId === link.id;
              const sourceInfo = getSourceBadge(link.utmSource);
              const uniqueRatio =
                link.totalClicks > 0
                  ? Math.round((link.uniqueVisitors / link.totalClicks) * 100)
                  : 0;

              return (
                <LinkPerformanceRow
                  key={link.id}
                  link={link}
                  isLight={isLight}
                  sourceInfo={sourceInfo}
                  uniqueRatio={uniqueRatio}
                  toggleLinkStatus={toggleLinkStatus}
                  handleCopyLink={handleCopyLink}
                  isCopied={isCopied}
                  deleteLink={deleteLink}
                />
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}
