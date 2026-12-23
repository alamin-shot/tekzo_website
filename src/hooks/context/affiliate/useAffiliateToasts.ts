import { useState, useCallback } from "react";
import type { AffiliateToast, AffiliateToastType } from "@/types/affiliate";

export function useAffiliateToasts() {
  // ─── Toasts ────────────────────────────────────────────────────────────────
  const [toasts, setToasts] = useState<AffiliateToast[]>([]);
  const showToast = useCallback((message: string, type: AffiliateToastType = "success", title = "") => {
    const id = Date.now().toString() + Math.random().toString(36).substring(2, 6);
    setToasts((prev) => [...prev, { id, message, type, title }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3800);
  }, []);
  const removeToast = useCallback((id: string | number) => setToasts((prev) => prev.filter((t) => t.id !== id)), []);

  return { showToast, toasts, removeToast };
}
