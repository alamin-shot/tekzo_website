import type { useLinkPerformanceTable } from "@/Components/Affiliate/Tracking/LinkPerformanceTable/hooks/useLinkPerformanceTable";
import type { AffiliateLink } from "@/types/affiliate";

type StatusCellProps = Pick<
  ReturnType<typeof useLinkPerformanceTable>,
  | "toggleLinkStatus" | "isLight"
> & {
  link: AffiliateLink;
};

export default function StatusCell({ toggleLinkStatus, link, isLight }: StatusCellProps) {
  return (
    <td className="py-3.5 px-3 text-center whitespace-nowrap">
      <button
        type="button"
        onClick={() => toggleLinkStatus(link.id)}
        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold border transition cursor-pointer ${
                          link.status === "Active"
                            ? isLight
                              ? "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100"
                              : "bg-emerald-500/15 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/25"
                            : isLight
                              ? "bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100"
                              : "bg-amber-500/15 text-amber-400 border-amber-500/30 hover:bg-amber-500/25"
                        }`}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
        <span>{link.status}</span>
      </button>
    </td>
  );
}
