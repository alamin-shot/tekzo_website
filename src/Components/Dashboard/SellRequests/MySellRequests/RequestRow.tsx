import type { SellRequestRowProps } from "@/types/props/dashboard";
import { fieldsOf, rec, findList, itemOpt } from "@/lib/json";
import Image from "next/image";
import { mediaSrc } from "@/helpers/media";
import { str, nodeOf } from "@/lib/render";
import { ImageIcon, Pencil, Trash2 } from "lucide-react";
import { formatDate } from "@/helpers/Dashboard/SellRequests/MySellRequests/mySellRequests.helpers";
import { StatusBadge } from "@/Components/Dashboard/SellRequests/MySellRequests/StatusBadge";
import Link from "next/link";
import { formatNumber } from "@/lib/formatNumber";

export function RequestRow({ request, isLast, onDeleteClick, deleting }: SellRequestRowProps) {
  const r = fieldsOf(request);
  const coverImage =
    (r.images === null || r.images === undefined ? undefined : rec(findList(r.images, (img) => fieldsOf(img).is_primary))?.url) ||
    rec(itemOpt(r.images, 0))?.url ||
    null;

  return (
    <div
      className={`group flex items-center gap-4 py-4.5 transition-colors ${!isLast ? "border-b border-slate-100 dark:border-white/5" : ""}`}
    >
      {/* Thumbnail */}
      <div className="relative w-16 h-16 rounded-2xl overflow-hidden border border-slate-200/80 dark:border-white/10 bg-slate-50 dark:bg-slate-900 flex-shrink-0 shadow-sm group-hover:border-emerald-500/30 transition-colors">
        {coverImage ? (
          <Image
            src={mediaSrc(coverImage)}
            alt={str(r.ad_title) ?? ""}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="64px"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-slate-50 dark:bg-white/[0.02]">
            <ImageIcon size={20} className="text-slate-400 dark:text-slate-500" />
          </div>
        )}
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white truncate group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
          {nodeOf(r.ad_title)}
        </h3>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
            {nodeOf(rec(r.category)?.name)}
            {rec(r.brand)?.name ? ` · ${String(fieldsOf(r.brand).name)}` : ""}
          </span>
          <span className="text-slate-300 dark:text-white/10">•</span>
          <span className="text-[11px] text-slate-400 dark:text-slate-500">
            {formatDate(r.created_at)}
          </span>
        </div>
      </div>

      {/* Price, Status & Actions */}
      <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
        <span className="text-sm sm:text-base font-black text-slate-900 dark:text-white">
          ৳{formatNumber(Number(r.asking_price))}
        </span>
        <StatusBadge status={r.status} />
        <div className="flex items-center gap-1 mt-0.5">
          <Link
            href={`/dashboard/sell-your-device/${String(r.id)}`}
            className="p-1.5 rounded-lg text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-100 dark:hover:bg-white/5 transition-colors"
            title="Edit Listing"
          >
            <Pencil size={14} />
          </Link>
          <button
            type="button"
            onClick={() => onDeleteClick(request)}
            disabled={deleting}
            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors disabled:opacity-40 cursor-pointer"
            title="Delete Listing"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
