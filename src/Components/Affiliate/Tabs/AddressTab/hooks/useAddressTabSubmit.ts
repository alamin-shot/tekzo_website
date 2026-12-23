import type { AffiliateAddress } from "@/types/affiliate";
import type { FormEvent } from "react";
import type { useAddressTabState } from "@/Components/Affiliate/Tabs/AddressTab/hooks/useAddressTabState";

interface UseAddressTabSubmitParams {
  addressTabState: ReturnType<typeof useAddressTabState>;
  editingId: string | null;
}

export function useAddressTabSubmit({ addressTabState, editingId }: UseAddressTabSubmitParams) {
  const {
    setEditingId, setTitle, setFullName, setPhone, setStreetAddress, setArea, setCity,
    setPostalCode, setAddressType, setIsDefaultShipping, addresses, setIsDefaultBilling,
    setModalOpen, setLoading, title, addressType, fullName, phone, streetAddress, area,
    city, postalCode, isDefaultShipping, isDefaultBilling, editAddress, addAddress,
    setDeleteLoading, deleteAddress, setDeleteId,
  } = addressTabState;

  const openAddModal = () => {
    setEditingId(null);
    setTitle("");
    setFullName("Kawsar Hussain");
    setPhone("+880 1712-345678");
    setStreetAddress("");
    setArea("");
    setCity("Dhaka");
    setPostalCode("");
    setAddressType("Office");
    setIsDefaultShipping(addresses.length === 0);
    setIsDefaultBilling(addresses.length === 0);
    setModalOpen(true);
  };

  const openEditModal = (addr: AffiliateAddress) => {
    setEditingId(addr.id);
    setTitle(addr.title || "");
    setFullName(addr.fullName || "");
    setPhone(addr.phone || "");
    setStreetAddress(addr.streetAddress || "");
    setArea(addr.area || "");
    setCity(addr.city || "Dhaka");
    setPostalCode(addr.postalCode || "");
    setAddressType(addr.addressType || "Office");
    setIsDefaultShipping(addr.isDefaultShipping || false);
    setIsDefaultBilling(addr.isDefaultBilling || false);
    setModalOpen(true);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        title: title || `${addressType} Address`,
        fullName,
        phone,
        streetAddress,
        area,
        city,
        postalCode,
        addressType,
        isDefaultShipping,
        isDefaultBilling,
      };

      if (editingId) {
        await editAddress(editingId, payload);
      } else {
        await addAddress(payload);
      }
      setModalOpen(false);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string | null) => {
    if (!id) return;
    setDeleteLoading(true);
    try {
      await deleteAddress(id);
      setDeleteId(null);
    } finally {
      setDeleteLoading(false);
    }
  };

  return { openAddModal, openEditModal, handleSubmit, handleDelete };
}
