import type { usePayNowModal } from "@/hooks/Dashboard/Orders/OrderHistory/PayNowModal/usePayNowModal";
import { formatNumber } from "@/lib/formatNumber";

type AmountInputProps = Pick<
  ReturnType<typeof usePayNowModal>,
  | "setAmount" | "maxAmount" | "amount"
> & {
  amountError: string | null;
};

export default function AmountInput({ setAmount, maxAmount, amount, amountError }: AmountInputProps) {
  return (
    <div className="mb-5">
      <div className="flex items-center justify-between mb-2">
        <label className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
          Amount to Pay
        </label>
        <button
          type="button"
          onClick={() => setAmount(String(maxAmount))}
          className="text-[10px] font-bold text-dash-accent-strong hover:underline cursor-pointer"
        >
          Pay Full
        </button>
      </div>
      <div className="relative">
        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-bold text-slate-400">
          ৳
        </span>
        <input
          type="number"
          min={1}
          max={maxAmount}
          value={amount}
          onChange={(e) => {
            const val = e.target.value;
            if (val === "" || Number(val) <= maxAmount) setAmount(val);
          }}
          className={`w-full pl-8 pr-4 py-2.5 rounded-xl border text-sm font-semibold outline-none transition ${
                amountError
                  ? "border-rose-400 bg-rose-50/20 text-rose-600"
                  : "border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.04] text-slate-900 dark:text-white focus:border-[#02a98e] focus:ring-2 focus:ring-[#02a98e]/20"
              }`}
          placeholder={`Max ৳${formatNumber(maxAmount)}`}
        />
      </div>
      {amountError ? (
        <p className="text-xs text-rose-500 mt-1 font-medium">{amountError}</p>
      ) : (
        <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
          Max payable: ৳{formatNumber(maxAmount)}
        </p>
      )}
    </div>
  );
}
