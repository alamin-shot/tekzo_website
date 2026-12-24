import { useCallback } from "react";
import type { WithdrawalRequest } from "@/types/props/affiliate";
import type { AffiliateTransaction } from "@/types/affiliate";
import { rand4 } from "@/helpers/context/affiliate/affiliate.helpers";
import type { useAffiliateToasts } from "@/hooks/context/affiliate/useAffiliateToasts";
import type { useAffiliateStats } from "@/hooks/context/affiliate/useAffiliateStats";
import type { useAffiliateData } from "@/hooks/context/affiliate/useAffiliateData";
import { formatNumber } from "@/lib/formatNumber";

type UseAffiliateWithdrawalParams = Pick<ReturnType<typeof useAffiliateToasts>, "showToast"> & Pick<ReturnType<typeof useAffiliateStats>, "derivedStats"> & Pick<
  ReturnType<typeof useAffiliateData>,
  | "paymentMethods" | "setTransactions"
>;

export function useAffiliateWithdrawal({ showToast, derivedStats, paymentMethods, setTransactions }: UseAffiliateWithdrawalParams) {
  // ─── Withdrawals ───────────────────────────────────────────────────────────
  const requestWithdrawal = useCallback(
    async ({ amount, paymentMethodId, note }: WithdrawalRequest) => {
      const parsed = Number(amount);
      if (!parsed || parsed <= 0) {
        showToast("Please enter a valid withdrawal amount.", "error", "Invalid Amount");
        return { success: false, error: "Invalid amount" };
      }
      if (parsed > derivedStats.availableBalance) {
        showToast(
          `Amount exceeds your available balance of ৳${formatNumber(derivedStats.availableBalance)}.`,
          "error",
          "Insufficient Balance",
        );
        return { success: false, error: "Insufficient balance" };
      }
      if (parsed < 1500) {
        showToast("Minimum withdrawal threshold is ৳1,500.", "error", "Threshold Not Met");
        return { success: false, error: "Minimum threshold is ৳1,500" };
      }

      const pm = paymentMethods.find((p) => p.id === paymentMethodId) || paymentMethods[0];
      const now = new Date();
      const txn: AffiliateTransaction = {
        id: `TXN-${now.getFullYear()}-${rand4()}`,
        date: now.toISOString(),
        formattedDate: now.toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }),
        type: "Payout Withdrawn",
        amount: parsed,
        direction: "debit",
        channel: pm ? `${pm.bankName || pm.name} (${pm.maskedNumber})` : "Bank Transfer",
        status: "Processing",
        referenceId: `WD-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}`,
        description: note || `Affiliate payout request via ${pm?.name || "Bank Transfer"}`,
      };
      setTransactions((prev) => [txn, ...prev]);
      showToast(
        `Withdrawal request for ৳${formatNumber(parsed)} submitted. Processing usually takes 24–48 hours.`,
        "success",
        "Payout Requested",
      );
      return { success: true, transaction: txn };
    },
    [derivedStats.availableBalance, paymentMethods, setTransactions, showToast],
  );

  return { requestWithdrawal };
}
