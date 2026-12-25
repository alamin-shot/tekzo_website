import { useNowSeconds } from "@/hooks/useNowSeconds";
import { secondsUntil, shortTimeLeft } from "@/helpers/bangladeshTime";

/** "6d 7h left" */
export default function TimeLeft({ endAt, className }: { endAt: number; className?: string }) {
  const now = useNowSeconds();
  return <span className={className}>{now === null ? "\u00a0" : shortTimeLeft(secondsUntil(endAt, now))}</span>;
}
