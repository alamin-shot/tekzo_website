"use client";

import { usePaymentMethodsTab } from "@/Components/Affiliate/Tabs/PaymentMethodsTab/hooks/usePaymentMethodsTab";
import PayoutAccountsDisbursementSection from "@/Components/Affiliate/Tabs/PaymentMethodsTab/PayoutAccountsDisbursementSection";
import RemovePayoutMethodSection from "@/Components/Affiliate/Tabs/PaymentMethodsTab/RemovePayoutMethodSection";
import PaymentMethodCard from "@/Components/Affiliate/Tabs/PaymentMethodsTab/PaymentMethodCard";
import BankNamePanel from "@/Components/Affiliate/Tabs/PaymentMethodsTab/BankNamePanel";

export default function PaymentMethodsTab() {
  const paymentMethodsTab = usePaymentMethodsTab();
  const {
    isLight, openAddModal, setDeleteConfirmId, modalOpen, setModalOpen, deleteConfirmId,
    deleteLoading, handleDelete,
  } = paymentMethodsTab;

  return (
    <div className="space-y-6 animate-in fade-in-50 duration-200">
      {/* 1. HEADER */}
      <PayoutAccountsDisbursementSection isLight={isLight} openAddModal={openAddModal} />

      {/* 2. PAYMENT METHOD CARDS (iOS WALLET STYLE) */}
      <PaymentMethodCard paymentMethodsTab={paymentMethodsTab} />

      {/* 3. ADD / EDIT MODAL */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setModalOpen(false)}
          />

          <BankNamePanel paymentMethodsTab={paymentMethodsTab} />
        </div>
      )}

      {/* 4. DELETE CONFIRMATION MODAL */}
      {deleteConfirmId && (
        <RemovePayoutMethodSection
          setDeleteConfirmId={setDeleteConfirmId}
          isLight={isLight}
          deleteLoading={deleteLoading}
          handleDelete={handleDelete}
          deleteConfirmId={deleteConfirmId}
        />
      )}
    </div>
  );
}
