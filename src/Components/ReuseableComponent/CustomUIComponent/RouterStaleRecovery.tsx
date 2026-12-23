"use client";

import { useRouterStaleRecovery } from "@/hooks/ReuseableComponent/CustomUIComponent/useRouterStaleRecovery";

// Next's client-side router cache can go stale after a tab sits idle for a
// while (background tab, sleep, long inactivity) — router.push() then
// silently hangs with no error. This used to be handled inside every
// PreFetchLink instance individually; centralizing it here as a single
// delegated click listener means every "data-nav-recovery" link on the site
// gets the same fallback without each one paying its own hydration cost
// (useRouter + usePathname + effects) for it. Mounted once in the root
// layout.
//
// KNOWN BUG #6 (preserved): the fallback compares pathname only and fires
// after 2 s, so slow navigations and query-only links get a hard reload.
export default function RouterStaleRecovery() {
  useRouterStaleRecovery();

  return null;
}
