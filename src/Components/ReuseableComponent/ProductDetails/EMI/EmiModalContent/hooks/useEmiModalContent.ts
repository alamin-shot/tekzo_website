import { useEmiModalContentState } from "@/Components/ReuseableComponent/ProductDetails/EMI/EmiModalContent/hooks/useEmiModalContentState";
import { useEmiModalContentEffects } from "@/Components/ReuseableComponent/ProductDetails/EMI/EmiModalContent/hooks/useEmiModalContentEffects";
import { useEmiModalContentInstallmentsDisplay } from "@/Components/ReuseableComponent/ProductDetails/EMI/EmiModalContent/hooks/useEmiModalContentInstallmentsDisplay";

interface UseEmiModalContentParams {
  product: unknown;
}

export function useEmiModalContent({ product }: UseEmiModalContentParams) {
  const emiModalContentState = useEmiModalContentState({ product });
  const {
    setSelectedBank, customAmount, search, selectedBank, setSearch, loading, error,
    setIsMobileDropdownOpen, setCustomAmount, defaultPrice, isMobileDropdownOpen,
  } = emiModalContentState;

  const { selectedBankData, filteredBanks } = useEmiModalContentEffects({ emiModalContentState });

  const { installmentsDisplay } = useEmiModalContentInstallmentsDisplay({ selectedBankData });

  return {
    search, setSearch, loading, error, filteredBanks, setSelectedBank, selectedBank,
    setIsMobileDropdownOpen, customAmount, setCustomAmount, defaultPrice,
    installmentsDisplay, isMobileDropdownOpen,
  };
}
