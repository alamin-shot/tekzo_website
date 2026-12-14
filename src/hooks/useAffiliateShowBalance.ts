import { useCallback, useSyncExternalStore } from "react";

const KEY = "aff_show_balance";
const EVENT = "aff-show-balance";

const read = () => {
  try {
    return localStorage.getItem(KEY) === "true";
  } catch {
    return false;
  }
};

const subscribe = (onChange: () => void) => {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
};

/**
 * Affiliate "show balance" preference, persisted in localStorage and shared by
 * the top navbar, mobile header and mobile drawer (toggling one updates all).
 * Hidden on the server and on first paint, so there is no hydration mismatch.
 */
export function useAffiliateShowBalance(): [boolean, () => void] {
  const showBalance = useSyncExternalStore(subscribe, read, () => false);
  const toggle = useCallback(() => {
    try {
      localStorage.setItem(KEY, String(!read()));
    } catch {
      // storage unavailable: the toggle simply does not persist
    }
    window.dispatchEvent(new Event(EVENT));
  }, []);
  return [showBalance, toggle];
}
