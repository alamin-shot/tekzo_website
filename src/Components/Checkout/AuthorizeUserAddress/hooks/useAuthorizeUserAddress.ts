import { useAddressState } from "@/Components/Checkout/AuthorizeUserAddress/hooks/useAddressState";
import { useLoadAddresses } from "@/Components/Checkout/AuthorizeUserAddress/hooks/useLoadAddresses";
import { useAddressActions } from "@/Components/Checkout/AuthorizeUserAddress/hooks/useAddressActions";

interface UseAuthorizeUserAddressParams {
  onAddressSelect: ((address: unknown) => void) | undefined;
}

export function useAuthorizeUserAddress({ onAddressSelect }: UseAuthorizeUserAddressParams) {
  const addressState = useAddressState();
  const { selectedId, setIsAddPopupOpen, selectedTab, loading, isAddPopupOpen } = addressState;

  useLoadAddresses({ addressState, onAddressSelect });

  const {
    tabs, handleTabChange, filteredAddresses, handleSelect, formatAddress, takenTypes,
    handleSaveAddress,
  } = useAddressActions({ addressState, onAddressSelect });

  return {
    loading, tabs, handleTabChange, selectedTab, setIsAddPopupOpen, filteredAddresses,
    selectedId, handleSelect, formatAddress, isAddPopupOpen, takenTypes, handleSaveAddress,
  };
}
