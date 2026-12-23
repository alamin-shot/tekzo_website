"use client";

import { FiCheckCircle } from "react-icons/fi";
import { lengthStrict } from "@/lib/json";
import { nodeOf } from "@/lib/render";
import { useDefaultBillingAddress } from "@/Components/Dashboard/AddressBook/DefaultBillingAddress/hooks/useDefaultBillingAddress";
import NoBillingAddress from "@/Components/Dashboard/AddressBook/DefaultBillingAddress/NoBillingAddress";
import BillingAddressHeader from "@/Components/Dashboard/AddressBook/DefaultBillingAddress/BillingAddressHeader";
import BillingAddressGrid from "@/Components/Dashboard/AddressBook/DefaultBillingAddress/BillingAddressGrid";

export default function DefaultBillingAddress() {
  const {
    handleSave, saveLoading, loading, addresses, error, saveSuccess, selectedId,
    setSelectedId,
  } = useDefaultBillingAddress();

  return (
    <div className="w-full space-y-6">
      <title>Default Billing Address - Tekzo Dashboard</title>

      {/* Header */}
      <BillingAddressHeader
        handleSave={handleSave}
        saveLoading={saveLoading}
        loading={loading}
        addresses={addresses}
      />

      {/* Error / Success Feedback */}
      {nodeOf(error && (
        <div className="p-4 text-xs font-semibold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/20 rounded-2xl">
          {nodeOf(error)}
        </div>
      ))}
      {saveSuccess && (
        <div className="p-4 text-xs font-bold text-dash-accent-strong bg-[#02a98e]/10 border border-[#02a98e]/20 rounded-2xl flex items-center gap-2">
          <FiCheckCircle size={16} /> Default billing address updated successfully!
        </div>
      )}

      {/* Content */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="bg-white dark:bg-[#0f182c] rounded-3xl border border-slate-200/80 dark:border-white/10 p-6 space-y-4 animate-pulse shadow-sm"
            >
              <div className="flex justify-between items-center">
                <div className="h-5 w-20 bg-slate-200 dark:bg-white/10 rounded-lg" />
                <div className="w-5 h-5 rounded-full bg-slate-200 dark:bg-white/10" />
              </div>
              <div className="h-4 w-3/4 bg-slate-200 dark:bg-white/10 rounded-lg" />
              <div className="h-3 w-1/2 bg-slate-100 dark:bg-white/5 rounded-lg" />
            </div>
          ))}
        </div>
      ) : lengthStrict(addresses) === 0 ? (
        <NoBillingAddress />
      ) : (
        <BillingAddressGrid
          addresses={addresses}
          selectedId={selectedId}
          setSelectedId={setSelectedId}
        />
      )}
    </div>
  );
}
