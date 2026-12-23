import { X, AlertCircle } from "lucide-react";
import WithdrawalAmountForm from "@/Components/Affiliate/Tabs/TransactionsTab/WithdrawalAmountForm";
import type { useTransactionsTab } from "@/Components/Affiliate/Tabs/TransactionsTab/hooks/useTransactionsTab";

interface RequestPayoutDisbursementFieldsProps {
  transactionsTab: ReturnType<typeof useTransactionsTab>;
}

export default function RequestPayoutDisbursementFields({ transactionsTab }: RequestPayoutDisbursementFieldsProps) {
  const { setShowWithdrawModal, isLight, modalError } = transactionsTab;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-in fade-in duration-150">
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        onClick={() => setShowWithdrawModal(false)}
      />

      <div className={`relative w-full max-w-md rounded-3xl border p-6 shadow-2xl z-10 space-y-4 ${
            isLight ? "bg-white border-slate-200" : "bg-dash-card border-dash-border"
          }`}>
        <div className={`flex items-center justify-between border-b pb-3 ${
              isLight ? "border-slate-200" : "border-dash-border"
            }`}>
          <div>
            <h3 className={`text-base font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
              Request Payout Disbursement
            </h3>
            <p className={`text-[11px] ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
              Transfers processed within 24 hours
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowWithdrawModal(false)}
            className={`p-1.5 rounded-xl border transition cursor-pointer ${
                  isLight
                    ? "bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900"
                    : "bg-dash-surface border-dash-border text-dash-text-muted hover:text-dash-text-primary"
                }`}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {modalError && (
          <div className={`p-3 rounded-xl border text-xs flex items-center gap-2 ${
                isLight ? "bg-rose-50 border-rose-200 text-rose-700" : "bg-rose-500/15 border-rose-500/30 text-rose-400"
              }`}>
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{modalError}</span>
          </div>
        )}

        <WithdrawalAmountForm transactionsTab={transactionsTab} />
      </div>
    </div>
  );
}
