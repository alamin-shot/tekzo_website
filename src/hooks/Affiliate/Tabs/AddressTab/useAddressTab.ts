import { useAddressTabState } from "@/hooks/Affiliate/Tabs/AddressTab/useAddressTabState";
import { useAddressTabSubmit } from "@/hooks/Affiliate/Tabs/AddressTab/useAddressTabSubmit";

export function useAddressTab() {
  const addressTabState = useAddressTabState();
  const {
    setTitle, setFullName, setPhone, setStreetAddress, setArea, setCity, setAddressType,
    setIsDefaultShipping, addresses, setModalOpen, title, addressType, fullName, phone,
    streetAddress, area, city, postalCode, isDefaultShipping, editingId, setDeleteId,
    isLight, setDefaultAddress, modalOpen, loading, deleteId, deleteLoading,
  } = addressTabState;

  const { openAddModal, openEditModal, handleSubmit, handleDelete } = useAddressTabSubmit({ addressTabState, editingId });

  return {
    isLight, openAddModal, addresses, setDefaultAddress, openEditModal, setDeleteId,
    modalOpen, setModalOpen, editingId, handleSubmit, title, setTitle, addressType,
    setAddressType, fullName, setFullName, phone, setPhone, streetAddress,
    setStreetAddress, area, setArea, city, setCity, isDefaultShipping,
    setIsDefaultShipping, loading, deleteId, deleteLoading, handleDelete,
  };
}
