import { useState, useEffect } from "react";
import clientFetchAPI from "@/utils/clientFetchAPI";
import { rec, findList, fieldsOf, errMessage } from "@/lib/json";

export function useDefaultShippingAddress() {
  const [addresses, setAddresses] = useState<unknown>([]);
  const [selectedId, setSelectedId] = useState<unknown>(null);
  const [loading, setLoading] = useState(true);
  const [saveLoading, setSaveLoading] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [error, setError] = useState<unknown>("");

  // ✅ Addresses fetch
  useEffect(() => {
    const fetchAddresses = async () => {
      setLoading(true);
      try {
        const data = await clientFetchAPI("/customer/addresses", "GET");
        const list = rec(data)?.data || [];
        setAddresses(list);

        const defaultAddr = findList(list, (a) => fieldsOf(a).is_default_shipping);
        if (defaultAddr) setSelectedId(fieldsOf(defaultAddr).id);
      } catch (err) {
        console.error("Failed to fetch addresses:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchAddresses();
  }, []);

  // ✅ Save default shipping
  const handleSave = async () => {
    if (!selectedId) {
      setError("Please select an address");
      return;
    }
    setSaveLoading(true);
    setSaveSuccess(false);
    setError("");

    try {
      await clientFetchAPI(`/customer/default-address/${String(selectedId)}`, "PATCH", {
        is_default_shipping: 1,
      });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      setError(errMessage(err) || "Failed to save");
    } finally {
      setSaveLoading(false);
    }
  };

  return {
    handleSave, saveLoading, loading, addresses, error, saveSuccess, selectedId,
    setSelectedId,
  };
}
