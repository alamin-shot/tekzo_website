import BankNameFields from "@/Components/Affiliate/Tabs/PaymentMethodsTab/BankNameFields";
import { Loader2 } from "lucide-react";
import type { usePaymentMethodsTab } from "@/Components/Affiliate/Tabs/PaymentMethodsTab/hooks/usePaymentMethodsTab";

interface BankNameFormProps {
  paymentMethodsTab: ReturnType<typeof usePaymentMethodsTab>;
}

export default function BankNameForm({ paymentMethodsTab }: BankNameFormProps) {
  const {
    handleSubmit, methodType, isLight, walletNumber, setWalletNumber, isDefault,
    setIsDefault, setModalOpen, loading,
  } = paymentMethodsTab;

  return (
    <form onSubmit={handleSubmit} className="space-y-3 text-xs">
      {methodType === "bank" ? (
        <BankNameFields paymentMethodsTab={paymentMethodsTab} />
      ) : (
        <div>
          <label className={`block font-semibold mb-1 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>
            {methodType === "bkash" ? "bKash" : "Nagad"} Personal / Merchant Number
          </label>
          <input
            type="tel"
            required
            value={walletNumber}
            onChange={(e) => setWalletNumber(e.target.value)}
            placeholder="+880 1700-000000"
            className={`w-full px-3 py-2 rounded-xl border font-mono focus:outline-none transition ${
                      isLight
                        ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-sky-500"
                        : "bg-dash-surface border-dash-border text-dash-text-primary focus:border-dash-border-focus"
                    }`}
          />
        </div>
      )}

      <div>
        <label className={`flex items-center gap-2 cursor-pointer pt-1 ${
                  isLight ? "text-slate-700" : "text-dash-text-secondary"
                }`}>
          <input
            type="checkbox"
            checked={isDefault}
            onChange={(e) => setIsDefault(e.target.checked)}
            className="rounded border-slate-300"
          />
          <span>Set as default payout destination</span>
        </label>
      </div>

      <div className="pt-2 flex gap-2">
        <button
          type="button"
          onClick={() => setModalOpen(false)}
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
          disabled={loading}
          className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 text-white font-bold flex items-center justify-center gap-2 shadow-lg cursor-pointer"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Save Account"}
        </button>
      </div>
    </form>
  );
}
