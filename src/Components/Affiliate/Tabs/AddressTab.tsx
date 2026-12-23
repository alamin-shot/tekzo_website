"use client";

import { Plus } from "lucide-react";
import { useAddressTab } from "@/Components/Affiliate/Tabs/AddressTab/hooks/useAddressTab";
import DeleteAddressSection from "@/Components/Affiliate/Tabs/AddressTab/DeleteAddressSection";
import SavedAddressGrid from "@/Components/Affiliate/Tabs/AddressTab/SavedAddressGrid";
import AddressLabelPanel from "@/Components/Affiliate/Tabs/AddressTab/AddressLabelPanel";

export default function AddressTab() {
  const addressTab = useAddressTab();
  const {
    isLight, openAddModal, setDeleteId, modalOpen, deleteId, deleteLoading, handleDelete,
  } = addressTab;

  return (
    <div className="space-y-6 animate-in fade-in-50 duration-200">
      {/* 1. HEADER */}
      <div
        className={`rounded-3xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors ${
          isLight ? "bg-white border border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border border-dash-border shadow-xs"
        }`}
      >
        <div>
          <h2 className={`text-xl font-black tracking-tight ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>Partner Address Book</h2>
          <p className={`text-xs mt-1 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>Dispatch locations for promotional merchandise, test samples, and tax invoicing</p>
        </div>

        <button
          type="button"
          onClick={openAddModal}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 text-white text-xs font-bold transition flex items-center gap-2 cursor-pointer shadow-lg self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Address</span>
        </button>
      </div>

      {/* 2. ADDRESS CARDS GRID */}
      <SavedAddressGrid addressTab={addressTab} />

      {/* 3. ADD / EDIT ADDRESS MODAL */}
      {modalOpen && (
        <AddressLabelPanel addressTab={addressTab} />
      )}

      {/* 4. DELETE CONFIRMATION MODAL */}
      {deleteId && (
        <DeleteAddressSection
          setDeleteId={setDeleteId}
          isLight={isLight}
          deleteLoading={deleteLoading}
          handleDelete={handleDelete}
          deleteId={deleteId}
        />
      )}
    </div>
  );
}
