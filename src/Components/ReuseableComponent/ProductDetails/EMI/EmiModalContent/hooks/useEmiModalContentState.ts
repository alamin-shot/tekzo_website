import { useState } from "react";
import { rec } from "@/lib/json";

interface UseEmiModalContentStateParams {
  product: unknown;
}

export function useEmiModalContentState({ product }: UseEmiModalContentStateParams) {
  const [search, setSearch] = useState("");
  // bank names are raw API values
  const [selectedBank, setSelectedBank] = useState<unknown>("");
  const [isMobileDropdownOpen, setIsMobileDropdownOpen] = useState(false);
  const [banks, setBanks] = useState<unknown[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<unknown>(null);

  const defaultPrice =
    Number(rec(product)?.discount_amount) > 0
      ? rec(product)?.final_price || rec(product)?.regular_price || 0
      : rec(product)?.regular_price || 0;

  const [customAmount, setCustomAmount] = useState(String(defaultPrice));
  // Raw bank+tenure data fetched once — no re-fetch on amount change
  const [rawBanks, setRawBanks] = useState<unknown[]>([]);

  return {
    setLoading, setRawBanks, setBanks, setSelectedBank, setError, customAmount, rawBanks,
    banks, search, selectedBank, setSearch, loading, error, setIsMobileDropdownOpen,
    setCustomAmount, defaultPrice, isMobileDropdownOpen,
  };
}
