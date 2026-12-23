import { useAffiliate } from "@/context/AffiliateContext";
import { useState } from "react";

export function usePaymentMethodsTabState() {
  const {
    paymentMethods,
    addPaymentMethod,
    editPaymentMethod,
    deletePaymentMethod,
    setDefaultPaymentMethod,
    theme,
  } = useAffiliate();

  const isLight = theme === "light";

  // Modal State for Add / Edit
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [methodType, setMethodType] = useState("bank"); // 'bank' | 'bkash' | 'nagad'
  const [bankName, setBankName] = useState("The City Bank Limited");
  const [accountName, setAccountName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [branch, setBranch] = useState("");
  const [routingNumber, setRoutingNumber] = useState("");
  const [walletNumber, setWalletNumber] = useState("");
  const [isDefault, setIsDefault] = useState(false);
  const [loading, setLoading] = useState(false);

  // Delete confirmation
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  return {
    setEditingId, setMethodType, setBankName, setAccountName, setAccountNumber, setBranch,
    setRoutingNumber, setWalletNumber, setIsDefault, paymentMethods, setModalOpen,
    setLoading, methodType, bankName, accountName, accountNumber, walletNumber, branch,
    routingNumber, isDefault, editingId, editPaymentMethod, addPaymentMethod,
    setDeleteLoading, deletePaymentMethod, setDeleteConfirmId, isLight,
    setDefaultPaymentMethod, modalOpen, loading, deleteConfirmId, deleteLoading,
  };
}
