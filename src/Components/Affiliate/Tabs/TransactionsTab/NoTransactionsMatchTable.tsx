import { CreditCard } from "lucide-react";
import type { useTransactionsTab } from "@/hooks/Affiliate/Tabs/TransactionsTab/useTransactionsTab";
import { formatNumber } from "@/lib/formatNumber";

type NoTransactionsMatchTableProps = Pick<
  ReturnType<typeof useTransactionsTab>,
  | "isLight" | "paginatedList"
>;

export default function NoTransactionsMatchTable({ isLight, paginatedList }: NoTransactionsMatchTableProps) {
  return (
    <tbody className={`divide-y ${isLight ? "divide-slate-100" : "divide-dash-border-subtle"}`}>
      {paginatedList.length === 0 ? (
        <tr>
          <td colSpan={6} className={`py-12 text-center ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
            No transactions match your search and filter criteria.
          </td>
        </tr>
      ) : (
        paginatedList.map((tx) => {
          const isPayout = tx.type === "Payout Withdrawn";
          const isBonus = tx.type === "Performance Bonus";
          const isAdjustment = tx.type === "Return Adjustment";

          return (
            <tr key={tx.id} className={`transition ${isLight ? "hover:bg-slate-50/80" : "hover:bg-dash-surface/60"}`}>
              <td className={`py-4 pl-6 font-mono font-bold ${
                        isLight ? "text-slate-900" : "text-dash-text-primary"
                      }`}>
                {tx.id}
              </td>
              <td className={`py-4 px-4 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                {tx.formattedDate || tx.date}
              </td>
              <td className="py-4 px-4 max-w-[240px]">
                <span className={`font-semibold block ${
                          isLight ? "text-slate-900" : "text-dash-text-primary"
                        }`}>
                  {tx.type}
                </span>
                <span className={`text-[11px] block truncate ${
                          isLight ? "text-slate-500" : "text-dash-text-muted"
                        }`}>
                  {tx.description}
                </span>
              </td>
              <td className="py-4 px-4">
                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] ${
                          isLight ? "bg-slate-100 border-slate-200 text-slate-700" : "bg-dash-surface border-dash-border text-dash-text-secondary"
                        }`}>
                  <CreditCard className={`w-3 h-3 ${isLight ? "text-sky-600" : "text-sky-400"}`} />
                  <span>{tx.channel}</span>
                </span>
              </td>
              <td className="py-4 px-4 text-right">
                <span
                  className={`font-black text-sm block ${
                            isPayout
                              ? isLight ? "text-sky-700" : "text-sky-400"
                              : isBonus
                              ? isLight ? "text-emerald-700" : "text-emerald-400"
                              : isAdjustment
                              ? isLight ? "text-rose-700" : "text-rose-400"
                              : isLight ? "text-slate-900" : "text-dash-text-primary"
                          }`}
                >
                  {isAdjustment ? "-" : isBonus ? "+" : ""}৳
                  {formatNumber(Number(tx.amount))}
                </span>
              </td>
              <td className="py-4 pr-6 text-center">
                <span
                  className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold border ${
                            tx.status === "Completed"
                              ? isLight
                                ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                : "bg-emerald-500/15 text-emerald-400 border-emerald-500/30"
                              : isLight
                                ? "bg-amber-50 text-amber-700 border-amber-200"
                                : "bg-amber-500/15 text-amber-400 border-amber-500/30"
                          }`}
                >
                  {tx.status}
                </span>
              </td>
            </tr>
          );
        })
      )}
    </tbody>
  );
}
