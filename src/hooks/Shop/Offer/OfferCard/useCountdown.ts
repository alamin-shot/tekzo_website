import type { CountdownParts } from "@/types/props/offer";
import { useNowSeconds } from "@/hooks/useNowSeconds";
import { secondsUntil, splitTime } from "@/helpers/bangladeshTime";

export function useCountdown(endAt: unknown): CountdownParts {
  // 0 until the first client render, as before (no server/client mismatch)
  const now = useNowSeconds();
  return splitTime(now === null ? 0 : secondsUntil(endAt, now));
}
