import { Building, Smartphone, Star } from "lucide-react";
import type { AffiliatePaymentMethod } from "@/types/affiliate";
import type { usePaymentMethodsTab } from "@/Components/Affiliate/Tabs/PaymentMethodsTab/hooks/usePaymentMethodsTab";

type PaymentMethodDetailsProps = Pick<
  ReturnType<typeof usePaymentMethodsTab>,
  | "isLight" | "setDefaultPaymentMethod"
> & {
  isBkash: boolean | undefined;
  isBank: boolean | undefined;
  pm: AffiliatePaymentMethod;
};

export default function PaymentMethodDetails({ isBkash, isBank, pm, isLight, setDefaultPaymentMethod }: PaymentMethodDetailsProps) {
  return (
    <div>
      <div className="flex items-center justify-between gap-2 mb-4">
        <div
          className={`w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-xs ${
                      isBkash
                        ? "bg-gradient-to-tr from-pink-600 to-rose-500"
                        : isBank
                        ? "bg-gradient-to-tr from-blue-600 to-indigo-500"
                        : "bg-gradient-to-tr from-orange-500 to-amber-500"
                    }`}
        >
          {isBank ? <Building className="w-5 h-5" /> : <Smartphone className="w-5 h-5" />}
        </div>

        {pm.isDefault ? (
          <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase border ${
                      isLight ? "bg-sky-50 text-sky-700 border-sky-200" : "bg-sky-500/15 text-sky-400 border-sky-500/30"
                    }`}>
            <Star className="w-3 h-3 fill-current" />
            Default Method
          </span>
        ) : (
          <button
            type="button"
            onClick={() => setDefaultPaymentMethod(pm.id)}
            className={`text-[11px] font-semibold cursor-pointer ${
                        isLight ? "text-slate-500 hover:text-sky-600" : "text-dash-text-muted hover:text-sky-400"
                      }`}
          >
            Make Default
          </button>
        )}
      </div>

      <h3 className={`text-base font-bold mb-1 ${
                  isLight ? "text-slate-900" : "text-dash-text-primary"
                }`}>
        {pm.provider || pm.name}
      </h3>
      <span className={`text-xs font-mono font-bold block mb-3 ${
                  isLight ? "text-slate-700" : "text-dash-text-secondary"
                }`}>
        {pm.accountNumber || pm.walletNumber}
      </span>

      {pm.accountName && (
        <p className={`text-xs ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
          Name: <strong className={isLight ? "text-slate-900" : "text-dash-text-primary"}>{pm.accountName}</strong>
        </p>
      )}
      {pm.branch && (
        <p className={`text-[11px] mt-0.5 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>Branch: {pm.branch}</p>
      )}
    </div>
  );
}
