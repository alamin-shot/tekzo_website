"use client";

import { useState, useEffect, useEffectEvent } from "react";
import { Home, Briefcase, MapPin, Plus, Check, Loader2 } from "lucide-react";
import clientFetchAPI from "@/utils/clientFetchAPI";
import AddAddressPopup from "@/Components/Dashboard/AddressBook/AddAddressPopup";
import type { LucideIcon } from "lucide-react";
import type { AuthorizeUserAddressProps } from "@/types/props/checkout";
import type { AddressSavePayload } from "@/types/props/dashboard";
import type { AddressType } from "@/types/address";
import { fieldsOf, filterList, findList, itemAt, lengthStrict, rec } from "@/lib/json";
import { idKey, nodeOf } from "@/lib/render";
import { addressContactOf, addressLabelOf, addressRecipientOf, addressTypeOf } from "@/lib/address";

// ─── type → icon / tab name ─────────────────────────────────────────────────
const TYPE_ICONS: Record<AddressType, LucideIcon> = {
  home: Home,
  office: Briefcase,
  other: MapPin,
};
const TYPE_NAMES: Record<AddressType, string> = { home: "Home", office: "Office", other: "Other" };
const TYPE_ORDER: AddressType[] = ["home", "office", "other"];

export default function AuthorizeUserAddress({ onAddressSelect }: AuthorizeUserAddressProps) {
  const [rawAddresses, setRawAddresses] = useState<unknown>([]); // full API array
  const [loading, setLoading] = useState(true);
  const [selectedTab, setSelectedTab] = useState<AddressType | "">(""); // active label tab
  const [selectedId, setSelectedId] = useState<unknown>(null); // selected address id
  const [isAddPopupOpen, setIsAddPopupOpen] = useState(false);

  // ── Fetch ────────────────────────────────────────────────────────────────
  // State is only set in promise callbacks, so this can run straight from mount.
  const loadAddresses = () =>
    clientFetchAPI("/customer/addresses", "GET")
      .then((data: unknown) => {
        const list = rec(data)?.data || [];
        setRawAddresses(list);

        // Auto-select first available tab
        if (Number(lengthStrict(list)) > 0) {
          // prefer default_shipping address's label, else first
          const defaultAddr = findList(list, (a) => fieldsOf(a).is_default_shipping);
          const initialTab = addressTypeOf(defaultAddr ?? itemAt(list, 0));
          setSelectedTab((prev) => prev || initialTab);
          if (defaultAddr && !selectedId) {
            setSelectedId(fieldsOf(defaultAddr).id);
            onAddressSelect?.(defaultAddr);
          } else if (!selectedId && itemAt(list, 0)) {
            setSelectedId(fieldsOf(itemAt(list, 0)).id);
            onAddressSelect?.(itemAt(list, 0));
          }
        }
      })
      .catch((err: unknown) => {
        console.error("Failed to fetch addresses:", err);
      })
      .finally(() => {
        setLoading(false);
      });

  // `loading` starts true, so the first load needs no reset.
  const loadInitialAddresses = useEffectEvent(() => {
    void loadAddresses();
  });

  useEffect(() => {
    loadInitialAddresses();
  }, []);

  // ── Handlers ─────────────────────────────────────────────────────────────
  const handleSaveAddress = async (formData: AddressSavePayload) => {
    try {
      const response = await clientFetchAPI(
        "/customer/addresses",
        "POST",
        formData,
      );
      const data = await clientFetchAPI("/customer/addresses", "GET");
      const list = rec(data)?.data || [];
      setRawAddresses(list);

      const newId = rec(rec(response)?.data)?.id || rec(rec(rec(response)?.data)?.data)?.id;
      let newlyAdded: unknown = null;

      if (newId) {
        newlyAdded = findList(list, (a) => String(fieldsOf(a).id) === String(newId));
      }
      if (!newlyAdded && Number(lengthStrict(list)) > 0) {
        newlyAdded =
          findList(list,
            (a) => addressTypeOf(a) === formData.type && fieldsOf(a).street === formData.street,
          ) || itemAt(list, Number(lengthStrict(list)) - 1);
      }

      if (newlyAdded) {
        setSelectedTab(addressTypeOf(newlyAdded));
        setSelectedId(fieldsOf(newlyAdded).id);
        onAddressSelect?.(newlyAdded);
      }

      setIsAddPopupOpen(false);
    } catch (err) {
      console.error("Failed to save address:", err);
      throw err;
    }
  };

  // ── Derived data ─────────────────────────────────────────────────────────

  // Tabs: Home, Office, Other (only the types the customer has saved)
  const tabs = TYPE_ORDER.filter((t) => filterList(rawAddresses, (a) => addressTypeOf(a) === t).length > 0);

  // Addresses matching the active tab
  const filteredAddresses = filterList(rawAddresses, (a) => addressTypeOf(a) === selectedTab);

  // Home / Office are one each, so the add modal disables those slots once saved.
  const takenTypes = TYPE_ORDER.filter((t) => t !== "other" && tabs.includes(t));

  const handleTabChange = (tab: AddressType) => {
    setSelectedTab(tab);
    setSelectedId(null); // clear selection when switching tab
  };

  const handleSelect = (addr: unknown) => {
    setSelectedId(fieldsOf(addr).id);
    onAddressSelect?.(addr);
  };

  // ── Address display string ────────────────────────────────────────────────
  const formatAddress = (addr: unknown) => {
    const a = fieldsOf(addr);
    const parts = [a.street, rec(a.area)?.thana, a.area_detail].filter(
      Boolean,
    );
    return parts.join(", ");
  };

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
          <div className="grid gap-3 min-h-[100px]">
            {filteredAddresses.length === 0 ? (
              <p className="text-sm text-gray-400 text-center py-6">
                No saved addresses here yet
              </p>
            ) : (
              filteredAddresses.map((addr) => {
                const isSelected = selectedId === fieldsOf(addr).id;
                // Who receives it: the address's saved recipient, else the customer.
                const receiver = addressRecipientOf(addr) ?? addressContactOf(addr);
                return (
                  <div
                    key={idKey(addr)}
                    onClick={() => handleSelect(addr)}
                    className={`flex items-start gap-3 rounded-xl px-4 py-3 cursor-pointer transition-all duration-200 border-1
            ${isSelected ? "bg-secondary/10 border-secondary shadow-sm" : "bg-dark border-transparent hover:border-gray-200"}`}
                  >
                    {/* Radio indicator */}
                    <div
                      className={`mt-1 w-4 h-4 rounded-full border flex items-center justify-center shrink-0 transition-colors
              ${isSelected ? "bg-secondary border-secondary" : "bg-dark border-gray-300"}`}
                    >
                      {isSelected && (
                        <Check
                          size={10}
                          className="text-white"
                          strokeWidth={3}
                        />
                      )}
                    </div>

                    {/* Address info */}
                    <div className="flex flex-col gap-0.5 min-w-0 flex-1">
                      <p
                        className={`text-[11px] font-bold uppercase tracking-tight ${isSelected ? "text-secondary" : "text-gray-400"}`}
                      >
                        {addressLabelOf(addr)}
                      </p>

                      <span
                        className={`text-sm leading-snug break-words ${isSelected ? "text-secondary font-medium" : "text-gray-700"}`}
                      >
                        {formatAddress(addr)}
                      </span>
                      {receiver && (
                        <p className="text-xs text-gray-500">
                          Receiver: <span className="font-semibold text-gray-700">{[receiver.name, receiver.phone].filter(Boolean).join(" • ")}</span>
                          {addressRecipientOf(addr) ? <span className="ml-1 text-amber-600">(someone else)</span> : null}
                        </p>
                      )}

                      {/* Badges */}
                      <div className="flex gap-1.5 mt-2 flex-wrap">
                        {nodeOf(fieldsOf(addr).is_default_shipping && (
                          <span className="text-[9px] font-bold bg-secondary/20 text-secondary px-2 py-0.5 rounded uppercase">
                            Default
                          </span>
                        ))}
                        {nodeOf(fieldsOf(addr).is_default_billing && (
                          <span className="text-[9px] font-bold bg-blue-100 text-blue-600 px-2 py-0.5 rounded uppercase">
                            Billing
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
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
