import { Plus } from "lucide-react";
import type { usePaymentMethodsTab } from "@/Components/Affiliate/Tabs/PaymentMethodsTab/hooks/usePaymentMethodsTab";

type PayoutAccountsDisbursementSectionProps = Pick<
  ReturnType<typeof usePaymentMethodsTab>,
  | "isLight" | "openAddModal"
>;

export default function PayoutAccountsDisbursementSection({ isLight, openAddModal }: PayoutAccountsDisbursementSectionProps) {
  return (
    <div className={`rounded-3xl border p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
        isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-xs"
      }`}>
      <div>
        <h2 className={`text-xl font-black tracking-tight ${
            isLight ? "text-slate-900" : "text-dash-text-primary"
          }`}>
          Payout Accounts & Disbursement Methods
        </h2>
        <p className={`text-xs mt-1 ${
            isLight ? "text-slate-500" : "text-dash-text-muted"
          }`}>
          Manage your verified bank accounts, bKash, and Nagad wallets for commission payouts
        </p>
      </div>

      <button
        type="button"
        onClick={openAddModal}
        className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 text-white text-xs font-bold transition flex items-center gap-2 cursor-pointer shadow-lg self-start sm:self-auto"
      >
        <Plus className="w-4 h-4" />
        <span>Add Payout Account</span>
      </button>
    </div>
  );
}
