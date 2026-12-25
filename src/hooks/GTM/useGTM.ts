import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { ORDER_DONE_PATH } from "@/data/GTM/gtm.data";
import { useConsentStore } from "@/stores/consent.store";
import { pushDataLayer } from "@/tracking/dataLayer";
import { deferTagListeners } from "@/tracking/deferTagListeners";
import { announceTagGroups, whenPageIsQuiet } from "@/tracking/tagStart";

export function useGTM() {
  const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;
  const [shouldLoad, setShouldLoad] = useState(false);
  // Tags run unless the visitor declined (ConsentBanner), and never before that
  // answer has been read. Until they start, dataLayer pushes wait in the page.
  const isAllowed = useConsentStore((state) => state.isRead && state.choice !== "declined");
  const isOrderDone = usePathname()?.startsWith(ORDER_DONE_PATH) ?? false;

  // The tags compete with the first picture for a slow phone's network and CPU,
  // so they start after "load" and a quiet moment. Not on the first tap or
  // scroll: running the whole container there made that tap 260 to 508 ms slower
  // (docs/perf-audit/PERF_AUDIT_FINDINGS.md §9.3).
  useEffect(() => {
    if (shouldLoad || !isAllowed) return;
    return whenPageIsQuiet(isOrderDone, () => {
      deferTagListeners();
      setShouldLoad(true);
      pushDataLayer({ event: "gtm_idle" });
      announceTagGroups(isOrderDone);
    });
  }, [shouldLoad, isAllowed, isOrderDone]);

  return { shouldLoad, GTM_ID };
}
