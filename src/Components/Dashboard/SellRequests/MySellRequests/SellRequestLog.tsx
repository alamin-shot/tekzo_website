import { nodeOf, idKey } from "@/lib/render";
import { SkeletonRow } from "@/Components/Dashboard/SellRequests/MySellRequests/SkeletonRow";
import { lengthStrict, mapList, fieldsOf } from "@/lib/json";
import { Smartphone } from "lucide-react";
import Link from "next/link";
import { RequestRow } from "@/Components/Dashboard/SellRequests/MySellRequests/RequestRow";
import type { useMySellRequests } from "@/Components/Dashboard/SellRequests/MySellRequests/hooks/useMySellRequests";

interface SellRequestLogProps {
  mySellRequests: ReturnType<typeof useMySellRequests>;
  error: unknown;
}

export default function SellRequestLog({ mySellRequests, error }: SellRequestLogProps) {
  const {
    currentPage, totalPages, loading, requests, setDeleteTarget, deletingId,
  } = mySellRequests;

  return (
    <div className="bg-white dark:bg-[#0f182c] rounded-3xl border border-slate-200/80 dark:border-white/10 shadow-sm overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-100 dark:border-white/5 bg-slate-50/50 dark:bg-white/[0.01] flex items-center justify-between">
        <p className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
          Submissions Log
        </p>
        <span className="text-xs text-slate-400 dark:text-slate-500">
          Page {currentPage} of {nodeOf(totalPages)}
        </span>
      </div>

      <div className="px-6 pb-2">
        {loading &&
          [1, 2, 3].map((i) => <SkeletonRow key={i} isLast={i === 3} />)}

        {nodeOf(error && (
          <div className="py-6 text-center text-xs font-medium text-rose-500 bg-rose-50 dark:bg-rose-500/10 rounded-2xl my-4 border border-rose-200 dark:border-rose-500/20">
            {nodeOf(error)}
          </div>
        ))}

        {!loading && !error && lengthStrict(requests) === 0 && (
          <div className="py-16 text-center">
            <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-white/5 flex items-center justify-center text-slate-400 dark:text-slate-500 mx-auto mb-3">
              <Smartphone size={26} />
            </div>
            <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
              You haven&apos;t listed any devices yet
            </p>
            <Link
              href="/dashboard/sell-your-device"
              className="inline-block mt-4 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 hover:underline"
            >
              + List a Device for Sale
            </Link>
          </div>
        )}

        {!loading &&
          !error &&
          mapList(requests, (request, index) => (
            <RequestRow
              key={idKey(request)}
              request={request}
              isLast={index === Number(lengthStrict(requests)) - 1}
              onDeleteClick={setDeleteTarget}
              deleting={deletingId === fieldsOf(request).id}
            />
          ))}
      </div>
    </div>
  );
}
