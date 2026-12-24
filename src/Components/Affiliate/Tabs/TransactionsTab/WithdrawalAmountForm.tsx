import WithdrawalAmountField from "@/Components/Affiliate/Tabs/TransactionsTab/WithdrawalAmountField";
import { Loader2 } from "lucide-react";
import type { useTransactionsTab } from "@/hooks/Affiliate/Tabs/TransactionsTab/useTransactionsTab";
import { localeOpt } from "@/lib/json";

interface WithdrawalAmountFormProps {
  transactionsTab: ReturnType<typeof useTransactionsTab>;
}

export default function WithdrawalAmountForm({ transactionsTab }: WithdrawalAmountFormProps) {
  const {
    handleWithdrawSubmit, isLight, derivedStats, withdrawAmount, setWithdrawAmount,
    selectedPaymentMethod, setSelectedPaymentMethod, paymentMethods, withdrawNote,
    setWithdrawNote, setShowWithdrawModal, withdrawLoading,
  } = transactionsTab;

  return (
    <form onSubmit={handleWithdrawSubmit} className="space-y-4 text-xs">
      <div className={`p-3 rounded-2xl border flex items-center justify-between ${
                isLight ? "bg-slate-50 border-slate-200" : "bg-dash-surface border-dash-border"
              }`}>
        <span className={isLight ? "text-slate-600" : "text-dash-text-muted"}>Available Balance:</span>
        <span className={`font-black text-base ${isLight ? "text-emerald-700" : "text-emerald-400"}`}>
          ৳{localeOpt(derivedStats?.availableBalance) || 0}
        </span>
      </div>

      <WithdrawalAmountField
        isLight={isLight}
        derivedStats={derivedStats}
        withdrawAmount={withdrawAmount}
        setWithdrawAmount={setWithdrawAmount}
      />

      <div>
        <label className={`block font-semibold mb-1 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>
          Payout Method
        </label>
        <select
          value={selectedPaymentMethod}
          onChange={(e) => setSelectedPaymentMethod(e.target.value)}
          className={`w-full px-3 py-2 rounded-xl border focus:outline-none cursor-pointer ${
                    isLight
                      ? "bg-slate-50 border-slate-200 text-slate-900 focus:border-sky-500"
                      : "bg-dash-surface border-dash-border text-dash-text-primary focus:border-dash-border-focus"
                  }`}
        >
          {paymentMethods.map((pm) => (
            <option key={pm.id} value={pm.id}>
              {pm.provider} - {pm.accountNumber} ({pm.type}) {pm.isDefault ? "★ Default" : ""}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className={`block font-semibold mb-1 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>
          Reference Note (Optional)
        </label>
        <input
          type="text"
          value={withdrawNote}
          onChange={(e) => setWithdrawNote(e.target.value)}
          placeholder="e.g. March commission withdrawal"
          className={`w-full px-3 py-2 rounded-xl border focus:outline-none transition ${
                    isLight
                      ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-sky-500"
                      : "bg-dash-surface border-dash-border text-dash-text-primary placeholder:text-dash-text-muted focus:border-dash-border-focus"
                  }`}
        />
      </div>

      <div className="pt-2 flex gap-2">
        <button
          type="button"
          onClick={() => setShowWithdrawModal(false)}
          className={`flex-1 py-2.5 rounded-xl border font-semibold transition cursor-pointer ${
                    isLight
                      ? "bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-700"
                      : "bg-dash-surface border-dash-border text-dash-text-secondary"
                  }`}
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={withdrawLoading || derivedStats.availableBalance < 500}
          className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 text-white font-bold flex items-center justify-center gap-2 shadow-lg disabled:opacity-40 cursor-pointer"
        >
          {withdrawLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Confirm Payout"}
        </button>
      </div>
    </form>
  );
}
