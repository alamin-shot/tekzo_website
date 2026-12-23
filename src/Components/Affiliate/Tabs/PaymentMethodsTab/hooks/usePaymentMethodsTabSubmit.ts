import type { AffiliatePaymentMethod } from "@/types/affiliate";
import type { FormEvent } from "react";
import type { usePaymentMethodsTabState } from "@/Components/Affiliate/Tabs/PaymentMethodsTab/hooks/usePaymentMethodsTabState";

interface UsePaymentMethodsTabSubmitParams {
  paymentMethodsTabState: ReturnType<typeof usePaymentMethodsTabState>;
  editingId: string | null;
}

export function usePaymentMethodsTabSubmit({ paymentMethodsTabState, editingId }: UsePaymentMethodsTabSubmitParams) {
  const {
    setEditingId, setMethodType, setBankName, setAccountName, setAccountNumber, setBranch,
    setRoutingNumber, setWalletNumber, setIsDefault, paymentMethods, setModalOpen,
    setLoading, methodType, bankName, accountName, accountNumber, walletNumber, branch,
    routingNumber, isDefault, editPaymentMethod, addPaymentMethod, setDeleteLoading,
    deletePaymentMethod, setDeleteConfirmId,
  } = paymentMethodsTabState;

  const openAddModal = () => {
    setEditingId(null);
    setMethodType("bank");
    setBankName("The City Bank Limited");
    setAccountName("");
    setAccountNumber("");
    setBranch("");
    setRoutingNumber("");
    setWalletNumber("");
    setIsDefault(paymentMethods.length === 0);
    setModalOpen(true);
  };

  const openEditModal = (pm: AffiliatePaymentMethod) => {
    setEditingId(pm.id);
    setMethodType(pm.type || "bank");
    setBankName(pm.bankName || "The City Bank Limited");
    setAccountName(pm.accountName || "");
    setAccountNumber(pm.accountNumber || "");
    setBranch(pm.branch || "");
    setRoutingNumber(pm.routingNumber || "");
    setWalletNumber(pm.walletNumber || "");
    setIsDefault(pm.isDefault || false);
    setModalOpen(true);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        type: methodType,
        provider:
          methodType === "bank"
            ? bankName
            : methodType === "bkash"
            ? "bKash"
            : "Nagad",
        bankName: methodType === "bank" ? bankName : undefined,
        accountName: methodType === "bank" ? accountName : undefined,
        accountNumber: methodType === "bank" ? accountNumber : walletNumber,
        branch: methodType === "bank" ? branch : undefined,
        routingNumber: methodType === "bank" ? routingNumber : undefined,
        walletNumber: methodType !== "bank" ? walletNumber : undefined,
        isDefault,
      };

      if (editingId) {
        await editPaymentMethod(editingId, payload);
      } else {
        await addPaymentMethod(payload);
      }
      setModalOpen(false);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string | null) => {
    if (!id) return;
    setDeleteLoading(true);
    try {
      await deletePaymentMethod(id);
      setDeleteConfirmId(null);
    } finally {
      setDeleteLoading(false);
    }
  };

  return { openAddModal, openEditModal, handleSubmit, handleDelete };
}
