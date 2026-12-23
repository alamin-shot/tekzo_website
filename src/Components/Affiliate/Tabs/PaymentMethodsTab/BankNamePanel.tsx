import { X } from "lucide-react";
import BankNameForm from "@/Components/Affiliate/Tabs/PaymentMethodsTab/BankNameForm";
import type { usePaymentMethodsTab } from "@/Components/Affiliate/Tabs/PaymentMethodsTab/hooks/usePaymentMethodsTab";

interface BankNamePanelProps {
  paymentMethodsTab: ReturnType<typeof usePaymentMethodsTab>;
}

export default function BankNamePanel({ paymentMethodsTab }: BankNamePanelProps) {
  const {
    isLight, editingId, setModalOpen, setMethodType, methodType,
  } = paymentMethodsTab;

  return (
    <div className={`relative w-full max-w-md rounded-3xl border p-6 shadow-2xl z-10 space-y-4 ${
            isLight ? "bg-white border-slate-200" : "bg-dash-card border-dash-border"
          }`}>
      <div className={`flex items-center justify-between border-b pb-3 ${
              isLight ? "border-slate-200" : "border-dash-border"
            }`}>
        <h3 className={`text-base font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
          {editingId ? "Edit Payout Method" : "Add Payout Method"}
        </h3>
        <button
          type="button"
          onClick={() => setModalOpen(false)}
          className={`p-1.5 rounded-xl border transition cursor-pointer ${
                  isLight
                    ? "bg-slate-100 border-slate-200 text-slate-500 hover:text-slate-800"
                    : "bg-dash-surface border-dash-border text-dash-text-muted hover:text-dash-text-primary"
                }`}
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Type Switcher */}
      <div className={`w-full flex justify-between p-1 border rounded-2xl ${
              isLight ? "bg-slate-100 border-slate-200" : "bg-dash-surface border-dash-border"
            }`}>
        <button
          type="button"
          onClick={() => setMethodType("bank")}
          className={`flex-1 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                  methodType === "bank"
                    ? isLight
                      ? "bg-white text-slate-900 shadow-xs border border-slate-200/80"
                      : "bg-dash-card text-dash-text-primary shadow-xs"
                    : isLight
                      ? "text-slate-600 hover:text-slate-900"
                      : "text-dash-text-muted hover:text-dash-text-primary"
                }`}
        >
          Bank Transfer
        </button>
        <button
          type="button"
          onClick={() => setMethodType("bkash")}
          className={`flex-1 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                  methodType === "bkash"
                    ? isLight
                      ? "bg-white text-slate-900 shadow-xs border border-slate-200/80"
                      : "bg-dash-card text-dash-text-primary shadow-xs"
                    : isLight
                      ? "text-slate-600 hover:text-slate-900"
                      : "text-dash-text-muted hover:text-dash-text-primary"
                }`}
        >
          bKash
        </button>
        <button
          type="button"
          onClick={() => setMethodType("nagad")}
          className={`flex-1 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                  methodType === "nagad"
                    ? isLight
                      ? "bg-white text-slate-900 shadow-xs border border-slate-200/80"
                      : "bg-dash-card text-dash-text-primary shadow-xs"
                    : isLight
                      ? "text-slate-600 hover:text-slate-900"
                      : "text-dash-text-muted hover:text-dash-text-primary"
                }`}
        >
          Nagad
        </button>
      </div>

      <BankNameForm paymentMethodsTab={paymentMethodsTab} />
    </div>
  );
}
