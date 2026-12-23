import type { AddressSavePayload } from "@/types/props/dashboard";
import clientFetchAPI from "@/utils/clientFetchAPI";
import { rec, findList, fieldsOf, lengthStrict, itemAt, filterList } from "@/lib/json";
import { addressTypeOf } from "@/lib/address";
import { TYPE_ORDER } from "@/Components/Checkout/AuthorizeUserAddress/authorizeUserAddress.data";
import type { AddressType } from "@/types/address";
import type { useAddressState } from "@/Components/Checkout/AuthorizeUserAddress/hooks/useAddressState";

interface UseAddressActionsParams {
  addressState: ReturnType<typeof useAddressState>;
  onAddressSelect: ((address: unknown) => void) | undefined;
}

export function useAddressActions({ addressState, onAddressSelect }: UseAddressActionsParams) {
  const {
    setRawAddresses, setSelectedTab, setSelectedId, setIsAddPopupOpen, rawAddresses,
    selectedTab,
  } = addressState;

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

  return {
    tabs, handleTabChange, filteredAddresses, handleSelect, formatAddress, takenTypes,
    handleSaveAddress,
  };
}
