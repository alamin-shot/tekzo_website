import type { CountdownParts } from "@/types/props/offer";
import { useNowSeconds } from "@/hooks/useNowSeconds";
import { toDateInput } from "@/lib/json";

export function useCountdown(endAt: unknown): CountdownParts {
  // 0 until the first client render, as before (no server/client mismatch)
  const now = useNowSeconds();
  const total =
    now === null ? 0 : Math.max(0, Math.floor(new Date(toDateInput(endAt)).getTime() / 1000) - now);

  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    mins: Math.floor((total % 3600) / 60),
    secs: total % 60,
  };
}
