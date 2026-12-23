import { Check, Copy, BarChart2, Trash2 } from "lucide-react";
import Link from "next/link";
import type { useLinkPerformanceTable } from "@/Components/Affiliate/Tracking/LinkPerformanceTable/hooks/useLinkPerformanceTable";
import type { AffiliateLink } from "@/types/affiliate";

type ActionsProps = Pick<
  ReturnType<typeof useLinkPerformanceTable>,
  | "handleCopyLink" | "isLight" | "deleteLink"
> & {
  link: AffiliateLink;
  isCopied: boolean;
};

export default function Actions({ handleCopyLink, link, isLight, isCopied, deleteLink }: ActionsProps) {
  return (
    <td className="py-3.5 px-4 text-right whitespace-nowrap">
      <div className="flex items-center justify-end gap-1.5">
        {/* 1-Click Copy Short Link */}
        <button
          type="button"
          onClick={() => handleCopyLink(link)}
          title="Copy short referral link"
          className={`p-1.5 rounded-lg border transition cursor-pointer ${
                            isLight
                              ? "bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-700"
                              : "bg-dash-surface border-dash-border hover:border-dash-border-focus text-dash-text-secondary hover:text-dash-text-primary"
                          }`}
        >
          {isCopied ? (
            <Check className="w-3.5 h-3.5 text-emerald-600" />
          ) : (
            <Copy className="w-3.5 h-3.5 text-sky-600" />
          )}
        </button>

        {/* View Deep Analytics Route */}
        <Link
          href={`/affiliate-program/tracking/${link.id}`}
          title="View detailed traffic & conversion analytics"
          className={`px-2 py-1 rounded-lg border font-bold text-[10px] flex items-center gap-1 transition cursor-pointer ${
                            isLight
                              ? "bg-sky-50 border-sky-200 text-sky-700 hover:bg-sky-100"
                              : "bg-sky-500/15 border-sky-500/30 hover:bg-sky-500/25 text-sky-400"
                          }`}
        >
          <BarChart2 className="w-3 h-3" />
          <span>Stats</span>
        </Link>

        {/* Delete */}
        <button
          type="button"
          onClick={() => {
            if (
              confirm(
                `Are you sure you want to delete tracking link "${link.title}"?`
              )
            ) {
              deleteLink(link.id);
            }
          }}
          title="Delete tracking link"
          className={`p-1.5 rounded-lg border transition cursor-pointer ${
                            isLight
                              ? "bg-slate-100 border-slate-200 hover:bg-rose-50 hover:border-rose-200 text-slate-400 hover:text-rose-600"
                              : "bg-dash-surface border-dash-border hover:border-red-500/40 text-dash-text-muted hover:text-red-400"
                          }`}
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>
    </td>
  );
}
