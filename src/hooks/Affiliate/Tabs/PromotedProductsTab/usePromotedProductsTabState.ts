import { useAffiliate } from "@/context/AffiliateContext";
import { useState } from "react";

export function usePromotedProductsTabState() {
  const {
    promotedProducts,
    copyToClipboard,
    theme,
  } = useAffiliate();

  const isLight = theme === "light";

  // Search & Filter States
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all"); // "all" | "Running" | "Closed"
  const [sortBy, setSortBy] = useState("date-desc"); // "date-desc" | "clicks-desc" | "purchases-desc" | "commission-desc" | "price-desc"

  // Feedback State
  const [copiedId, setCopiedId] = useState<string | null>(null);

  return {
    promotedProducts, searchTerm, statusFilter, sortBy, copyToClipboard, setCopiedId,
    isLight, setSearchTerm, setStatusFilter, setSortBy, copiedId,
  };
}
