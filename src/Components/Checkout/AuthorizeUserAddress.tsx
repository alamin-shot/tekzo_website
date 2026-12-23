"use client";

import { Plus, Loader2 } from "lucide-react";
import AddAddressPopup from "@/Components/Dashboard/AddressBook/AddAddressPopup";
import type { AuthorizeUserAddressProps } from "@/types/props/checkout";
import {
  TYPE_ICONS,
  TYPE_NAMES
} from "@/Components/Checkout/AuthorizeUserAddress/authorizeUserAddress.data";
import { useAuthorizeUserAddress } from "@/Components/Checkout/AuthorizeUserAddress/hooks/useAuthorizeUserAddress";
import AddressCards from "@/Components/Checkout/AuthorizeUserAddress/AddressCards";

export default function AuthorizeUserAddress({ onAddressSelect }: AuthorizeUserAddressProps) {
  const {
    loading, tabs, handleTabChange, selectedTab, setIsAddPopupOpen, filteredAddresses,
    selectedId, handleSelect, formatAddress, isAddPopupOpen, takenTypes, handleSaveAddress,
  } = useAuthorizeUserAddress({ onAddressSelect });

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <div className="bg-dark rounded-2xl border border-gray-100 shadow-sm p-6 w-full">
      <p className="text-[11px] font-semibold uppercase tracking-widest text-gray-400 mb-4">
        Shipping To
      </p>

      {/* ── Tab buttons ── */}
      {loading ? (
        <div className="flex items-center gap-2 text-gray-400 text-sm py-4">
          <Loader2 size={16} className="animate-spin" />
          Loading addresses…
        </div>
      ) : (
        <>
          <div className="flex flex-wrap gap-2 mb-5">
            {tabs.map((tab) => {
              const Icon = TYPE_ICONS[tab];
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => handleTabChange(tab)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border transition-all duration-200 cursor-pointer
                    ${selectedTab === tab ? "bg-secondary border-secondary text-white shadow-md" : "bg-dark border-gray-200 text-gray-600 hover:border-secondary hover:text-secondary"}`}
                >
                  <Icon size={14} />
                  {TYPE_NAMES[tab]}
                </button>
              );
            })}

            {/* Add New → opens address popup */}
            <button
              type="button"
              onClick={() => setIsAddPopupOpen(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border border-dashed border-gray-300 text-gray-400 hover:border-secondary hover:text-secondary transition-all cursor-pointer"
            >
              <Plus size={14} /> Add New
            </button>
          </div>

          {/* ── Address cards ── */}
          <AddressCards
            filteredAddresses={filteredAddresses}
            selectedId={selectedId}
            handleSelect={handleSelect}
            formatAddress={formatAddress}
          />
        </>
      )}

      {isAddPopupOpen && (
        <AddAddressPopup
          takenTypes={takenTypes}
          defaultType={selectedTab === "other" ? "other" : undefined}
          onClose={() => setIsAddPopupOpen(false)}
          onSave={handleSaveAddress}
        />
      )}
    </div>
  );
}
