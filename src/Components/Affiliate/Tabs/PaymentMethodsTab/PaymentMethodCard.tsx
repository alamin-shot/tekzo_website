import PaymentMethodDetails from "@/Components/Affiliate/Tabs/PaymentMethodsTab/PaymentMethodDetails";
import { ShieldCheck, Edit2, Trash2 } from "lucide-react";
import type { usePaymentMethodsTab } from "@/Components/Affiliate/Tabs/PaymentMethodsTab/hooks/usePaymentMethodsTab";

interface PaymentMethodCardProps {
  paymentMethodsTab: ReturnType<typeof usePaymentMethodsTab>;
}

export default function PaymentMethodCard({ paymentMethodsTab }: PaymentMethodCardProps) {
  const {
    paymentMethods, isLight, setDefaultPaymentMethod, openEditModal, setDeleteConfirmId,
  } = paymentMethodsTab;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {paymentMethods.map((pm) => {
        const isBank = pm.type === "bank" || pm.provider?.toLowerCase().includes("bank");
        const isBkash = pm.type === "bkash" || pm.provider?.toLowerCase().includes("bkash");

        return (
          <div
            key={pm.id}
            className={`rounded-3xl border p-6 flex flex-col justify-between relative transition-all group ${
                pm.isDefault
                  ? isLight
                    ? "bg-white border-sky-400 ring-1 ring-sky-400/30 shadow-md"
                    : "bg-gradient-to-br from-dash-card to-dash-surface border-sky-500/40 ring-1 ring-sky-500/20 shadow-xs"
                  : isLight
                    ? "bg-white border-slate-200 hover:border-slate-300 shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
                    : "bg-dash-card border-dash-border hover:border-dash-border-focus shadow-xs"
              }`}
          >
            <PaymentMethodDetails
              isBkash={isBkash}
              isBank={isBank}
              pm={pm}
              isLight={isLight}
              setDefaultPaymentMethod={setDefaultPaymentMethod}
            />

            {/* Bottom Actions */}
            <div className={`pt-4 mt-4 border-t flex items-center justify-between text-xs ${
                isLight ? "border-slate-100" : "border-dash-border-subtle"
              }`}>
              <span className={`text-[10px] font-bold flex items-center gap-1 ${
                  isLight ? "text-emerald-700" : "text-emerald-400"
                }`}>
                <ShieldCheck className="w-3.5 h-3.5" /> Verified
              </span>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => openEditModal(pm)}
                  className={`p-1.5 rounded-xl border transition cursor-pointer ${
                      isLight
                        ? "bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-600 hover:text-slate-900"
                        : "bg-dash-surface border-dash-border hover:border-dash-border-focus text-dash-text-muted hover:text-dash-text-primary"
                    }`}
                  title="Edit account"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>

                <button
                  type="button"
                  onClick={() => setDeleteConfirmId(pm.id)}
                  className={`p-1.5 rounded-xl border transition cursor-pointer ${
                      isLight
                        ? "bg-slate-100 hover:bg-rose-50 border-slate-200 hover:border-rose-200 text-slate-600 hover:text-rose-600"
                        : "bg-dash-surface border-dash-border hover:border-rose-500/50 text-dash-text-muted hover:text-rose-400"
                    }`}
                  title="Delete account"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
