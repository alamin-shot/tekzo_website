import { useCallback } from "react";
import type { AffiliateAddress } from "@/types/affiliate";
import type { useAffiliateData } from "@/hooks/context/affiliate/useAffiliateData";
import type { useAffiliateToasts } from "@/hooks/context/affiliate/useAffiliateToasts";

type UseAffiliateAddressesParams = Pick<ReturnType<typeof useAffiliateData>, "setAddresses"> & Pick<ReturnType<typeof useAffiliateToasts>, "showToast">;

export function useAffiliateAddresses({ setAddresses, showToast }: UseAffiliateAddressesParams) {
  // ─── Addresses ─────────────────────────────────────────────────────────────
  const addAddress = useCallback(
    async (data: Partial<AffiliateAddress>) => {
      const newAddress: AffiliateAddress = {
        id: `ADDR-${Date.now().toString().slice(-4)}`,
        title: "",
        fullName: "",
        phone: "",
        streetAddress: "",
        area: "",
        city: "",
        postalCode: "",
        addressType: "Home",
        country: "Bangladesh",
        ...data,
        isDefaultShipping: data.isDefaultShipping || false,
        isDefaultBilling: data.isDefaultBilling || false,
      };
      setAddresses((prev) => [
        newAddress,
        ...prev.map((a) => ({
          ...a,
          isDefaultShipping: newAddress.isDefaultShipping ? false : a.isDefaultShipping,
          isDefaultBilling: newAddress.isDefaultBilling ? false : a.isDefaultBilling,
        })),
      ]);
      showToast("New address added to your address book.", "success", "Address Added");
      return newAddress;
    },
    [setAddresses, showToast],
  );

  const editAddress = useCallback(
    async (id: string, data: Partial<AffiliateAddress>) => {
      setAddresses((prev) =>
        prev.map((a) =>
          a.id === id
            ? { ...a, ...data }
            : {
                ...a,
                isDefaultShipping: data.isDefaultShipping ? false : a.isDefaultShipping,
                isDefaultBilling: data.isDefaultBilling ? false : a.isDefaultBilling,
              },
        ),
      );
      showToast("Address details updated successfully.", "success", "Address Updated");
      return true;
    },
    [setAddresses, showToast],
  );

  const deleteAddress = useCallback(
    async (id: string) => {
      setAddresses((prev) => prev.filter((a) => a.id !== id));
      showToast("Address removed from your address book.", "info", "Address Deleted");
      return true;
    },
    [setAddresses, showToast],
  );

  const setDefaultAddress = useCallback(
    async (id: string, type: "shipping" | "billing" | "both" = "both") => {
      setAddresses((prev) =>
        prev.map((a) => ({
          ...a,
          isDefaultShipping: type === "billing" ? a.isDefaultShipping : a.id === id,
          isDefaultBilling: type === "shipping" ? a.isDefaultBilling : a.id === id,
        })),
      );
      showToast(`Default address updated for ${type}.`, "success", "Preferences Updated");
      return true;
    },
    [setAddresses, showToast],
  );

  return { addAddress, editAddress, deleteAddress, setDefaultAddress };
}
