import { usePaymentMethodsTabState } from "@/hooks/Affiliate/Tabs/PaymentMethodsTab/usePaymentMethodsTabState";
import { usePaymentMethodsTabSubmit } from "@/hooks/Affiliate/Tabs/PaymentMethodsTab/usePaymentMethodsTabSubmit";

export function usePaymentMethodsTab() {
  const paymentMethodsTabState = usePaymentMethodsTabState();
  const {
    setMethodType, setBankName, setAccountName, setAccountNumber, setBranch,
    setWalletNumber, setIsDefault, paymentMethods, setModalOpen, methodType, bankName,
    accountName, accountNumber, walletNumber, branch, isDefault, editingId,
    setDeleteConfirmId, isLight, setDefaultPaymentMethod, modalOpen, loading,
    deleteConfirmId, deleteLoading,
  } = paymentMethodsTabState;

  const { openAddModal, openEditModal, handleSubmit, handleDelete } = usePaymentMethodsTabSubmit({ paymentMethodsTabState, editingId });

  return {
    isLight, openAddModal, paymentMethods, setDefaultPaymentMethod, openEditModal,
    setDeleteConfirmId, modalOpen, setModalOpen, editingId, setMethodType, methodType,
    handleSubmit, bankName, setBankName, accountName, setAccountName, accountNumber,
    setAccountNumber, branch, setBranch, walletNumber, setWalletNumber, isDefault,
    setIsDefault, loading, deleteConfirmId, deleteLoading, handleDelete,
  };
}
