import { useAffiliate } from "@/context/AffiliateContext";
import { useState, useMemo } from "react";

export function useCouponsTab() {
  const {
    coupons,
    copyToClipboard,
    theme,
  } = useAffiliate();
  const isLight = theme === "light";

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Search & Filter
  const filteredCoupons = useMemo(() => {
    return coupons.filter((c) => {
      const matchesSearch =
        c.code.toLowerCase().includes(searchTerm.toLowerCase().trim()) ||
        c.description?.toLowerCase().includes(searchTerm.toLowerCase().trim());
      const matchesStatus =
        statusFilter === "all" ||
        c.status.toLowerCase() === statusFilter.toLowerCase();
      return matchesSearch && matchesStatus;
    });
  }, [coupons, searchTerm, statusFilter]);

  const handleCopy = async (code: string, id: string) => {
    const ok = await copyToClipboard(code, "Coupon code");
    if (ok) {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2500);
    }
  };

  return {
    isLight, searchTerm, setSearchTerm, statusFilter, setStatusFilter, filteredCoupons,
    handleCopy, copiedId,
  };
}
