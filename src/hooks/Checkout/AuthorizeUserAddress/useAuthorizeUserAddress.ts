import { useAddressState } from "@/hooks/Checkout/AuthorizeUserAddress/useAddressState";
import { useLoadAddresses } from "@/hooks/Checkout/AuthorizeUserAddress/useLoadAddresses";
import { useAddressActions } from "@/hooks/Checkout/AuthorizeUserAddress/useAddressActions";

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
