import { useCallback } from "react";
import type { AffiliatePaymentMethod } from "@/types/affiliate";
import { today } from "@/helpers/context/affiliate/affiliate.helpers";
import type { useAffiliateData } from "@/hooks/context/affiliate/useAffiliateData";
import type { useAffiliateToasts } from "@/hooks/context/affiliate/useAffiliateToasts";

type UseAffiliatePaymentMethodsParams = Pick<ReturnType<typeof useAffiliateData>, "setPaymentMethods"> & Pick<ReturnType<typeof useAffiliateToasts>, "showToast">;

export function useAffiliatePaymentMethods({ setPaymentMethods, showToast }: UseAffiliatePaymentMethodsParams) {
  // ─── Payment methods ───────────────────────────────────────────────────────
  const addPaymentMethod = useCallback(
    async (data: Partial<AffiliatePaymentMethod>) => {
      const masked =
        data.type === "bank"
          ? `•••• •••• ${data.accountNumber ? data.accountNumber.slice(-4) : "0000"}`
          : `${data.walletNumber ? data.walletNumber.slice(0, 5) : "01700"} ••• ${data.walletNumber ? data.walletNumber.slice(-3) : "000"}`;
      const newMethod: AffiliatePaymentMethod = {
        id: `PM-${Date.now().toString().slice(-4)}`,
        type: "bank",
        name: "",
        createdAt: today(),
        maskedNumber: masked,
        ...data,
        isDefault: data.isDefault || false,
      };
      setPaymentMethods((prev) => [
        ...(newMethod.isDefault ? prev.map((m) => ({ ...m, isDefault: false })) : prev),
        newMethod,
      ]);
      showToast("Payment method saved successfully.", "success", "Payment Method Added");
      return newMethod;
    },
    [setPaymentMethods, showToast],
  );

  const editPaymentMethod = useCallback(
    async (id: string, data: Partial<AffiliatePaymentMethod>) => {
      setPaymentMethods((prev) =>
        prev.map((pm) => (pm.id === id ? { ...pm, ...data } : data.isDefault ? { ...pm, isDefault: false } : pm)),
      );
      showToast("Payment method updated.", "success", "Changes Saved");
      return true;
    },
    [setPaymentMethods, showToast],
  );

  const deletePaymentMethod = useCallback(
    async (id: string) => {
      setPaymentMethods((prev) => prev.filter((pm) => pm.id !== id));
      showToast("Payment method removed.", "info", "Payment Method Deleted");
      return true;
    },
    [setPaymentMethods, showToast],
  );

  const setDefaultPaymentMethod = useCallback(
    async (id: string) => {
      setPaymentMethods((prev) => prev.map((pm) => ({ ...pm, isDefault: pm.id === id })));
      showToast("Default payout method updated.", "success", "Default Changed");
      return true;
    },
    [setPaymentMethods, showToast],
  );

  return { addPaymentMethod, editPaymentMethod, deletePaymentMethod, setDefaultPaymentMethod };
}
