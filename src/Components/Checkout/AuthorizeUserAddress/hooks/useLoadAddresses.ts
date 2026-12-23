import clientFetchAPI from "@/utils/clientFetchAPI";
import { rec, lengthStrict, findList, fieldsOf, itemAt } from "@/lib/json";
import { addressTypeOf } from "@/lib/address";
import { useEffectEvent, useEffect } from "react";
import type { useAddressState } from "@/Components/Checkout/AuthorizeUserAddress/hooks/useAddressState";

interface UseLoadAddressesParams {
  addressState: ReturnType<typeof useAddressState>;
  onAddressSelect: ((address: unknown) => void) | undefined;
}

export function useLoadAddresses({ addressState, onAddressSelect }: UseLoadAddressesParams) {
  const { setRawAddresses, setSelectedTab, selectedId, setSelectedId, setLoading } = addressState;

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
}
