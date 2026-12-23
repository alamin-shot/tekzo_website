import { useState, useEffectEvent, useEffect } from "react";
import type { AddressType } from "@/types/address";
import { addressOfType, addressTypeOf } from "@/lib/address";
import clientFetchAPI from "@/utils/clientFetchAPI";
import { rec, fieldsOf } from "@/lib/json";
import type { AddressSavePayload } from "@/types/props/dashboard";

export function useAddressBook() {
  const [addresses, setAddresses] = useState<unknown>([]);
  const [loading, setLoading] = useState(true);
  const [editData, setEditData] = useState<unknown>(null);
  const [newType, setNewType] = useState<AddressType | undefined>(undefined);

  // GET /customer/addresses is sorted: Home, Office, then Other (newest first).
  const list = Array.isArray(addresses) ? addresses : [];
  const home = addressOfType(list, "home");
  const office = addressOfType(list, "office");
  const others = list.filter((a) => addressTypeOf(a) === "other");
  const takenTypes: AddressType[] = [...(home ? ["home" as const] : []), ...(office ? ["office" as const] : [])];

  const openNew = (type?: AddressType) => {
    setNewType(type);
    setEditData({});
  };

  // ✅ Addresses fetch
  // State is only set in promise callbacks, so this can run straight from mount.
  const loadAddresses = () =>
    clientFetchAPI("/customer/addresses", "GET")
      .then((data: unknown) => setAddresses(rec(data)?.data || []))
      .catch((err: unknown) => console.error("Failed to fetch addresses:", err))
      .finally(() => setLoading(false));

  const fetchAddresses = async () => {
    setLoading(true);
    await loadAddresses();
  };

  // `loading` starts true, so the first load needs no reset.
  const loadInitialAddresses = useEffectEvent(() => {
    void loadAddresses();
  });

  useEffect(() => {
    loadInitialAddresses();
  }, []);

  const handleSaveAddress = async (formData: AddressSavePayload) => {
    try {
      if (rec(editData)?.id) {
        await clientFetchAPI(
          `/customer/addresses/${String(fieldsOf(editData).id)}`,
          "PUT",
          formData,
        );
      } else {
        await clientFetchAPI("/customer/addresses", "POST", formData);
      }
      await fetchAddresses();
      setEditData(null);
    } catch (err) {
      console.error("Failed to save address:", err);
      throw err;
    }
  };

  return {
    loading, addresses, openNew, home, setEditData, office, others, editData, takenTypes,
    newType, handleSaveAddress,
  };
}
