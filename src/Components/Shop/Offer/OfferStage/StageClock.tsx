import { useNowSeconds } from "@/hooks/useNowSeconds";
import { secondsUntil } from "@/helpers/bangladeshTime";
import { clockText } from "@/helpers/Shop/Offer/offerStage.helpers";
import styles from "@/app/styles/offers/stage.module.css";

/** "5 days 14:48:34". The end time is written under it, so screen readers skip the ticking numbers. */
export default function StageClock({ endAt }: { endAt: number }) {
  // null on the server and during hydration: the line holds its place
  const now = useNowSeconds();
  return (
    <p className={styles.time} aria-hidden data-testid="stage-clock">
      {now === null ? "\u00a0" : clockText(secondsUntil(endAt, now))}
    </p>
  );
}
