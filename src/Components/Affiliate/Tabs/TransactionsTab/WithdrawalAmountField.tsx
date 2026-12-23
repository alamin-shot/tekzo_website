import type { useTransactionsTab } from "@/Components/Affiliate/Tabs/TransactionsTab/hooks/useTransactionsTab";

type WithdrawalAmountFieldProps = Pick<
  ReturnType<typeof useTransactionsTab>,
  | "isLight" | "derivedStats" | "withdrawAmount" | "setWithdrawAmount"
>;

export default function WithdrawalAmountField({ isLight, derivedStats, withdrawAmount, setWithdrawAmount }: WithdrawalAmountFieldProps) {
  return (
    <div>
      <label className={`block font-semibold mb-1 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>
        Withdrawal Amount (৳)
      </label>
      <input
        type="number"
        required
        min="500"
        max={derivedStats.availableBalance}
        value={withdrawAmount}
        onChange={(e) => setWithdrawAmount(e.target.value)}
        placeholder="e.g. 15000"
        className={`w-full px-3 py-2 rounded-xl border text-sm font-bold focus:outline-none transition ${
                    isLight
                      ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-sky-500"
                      : "bg-dash-surface border-dash-border text-dash-text-primary placeholder:text-dash-text-muted focus:border-dash-border-focus"
                  }`}
      />
      <span className={`text-[10px] mt-1 block ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
        Min. request: ৳500
      </span>
    </div>
  );
}
