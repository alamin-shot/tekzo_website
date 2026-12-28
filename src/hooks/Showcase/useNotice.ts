import { useEffect } from "react";
import { NOTICE_MS } from "@/data/Showcase/showcase.data";
import { useShowcaseStore } from "@/stores/showcase.store";

export function useNotice() {
  const notice = useShowcaseStore((s) => s.notice);
  const clearNotice = useShowcaseStore((s) => s.clearNotice);

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(clearNotice, NOTICE_MS);
    return () => clearTimeout(timer);
  }, [notice, clearNotice]);

  return { notice, clearNotice };
}
