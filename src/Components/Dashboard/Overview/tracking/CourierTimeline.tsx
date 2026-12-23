import type { CourierTimelineProps } from "@/types/props/dashboard";
import { dateTime } from "@/helpers/Dashboard/format";

const VISIBLE = 3;

/** Real courier events, newest first; same label + time already grouped by the mapper. */
export default function CourierTimeline({ entries }: CourierTimelineProps) {
  const shown = entries.slice(0, VISIBLE);
  const hidden = entries.length - shown.length;

  return (
    <ol className="mt-3">
      {shown.map((e, i) => (
        <li key={`${e.label}-${e.at}`} className="relative flex gap-3 pb-3 last:pb-0">
          {i < shown.length - 1 ? <span className="absolute left-[5px] top-3 h-full w-px bg-dash-border" aria-hidden /> : null}
          <span
            className={`relative mt-1 size-[11px] shrink-0 rounded-full border-2 ${
              i === 0 ? "border-dash-text-primary bg-dash-accent" : "border-dash-border bg-dash-card"
            }`}
            aria-hidden
          />
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline justify-between gap-2">
              <p className={`text-xs ${i === 0 ? "font-semibold" : "text-dash-text-secondary"}`}>{e.label}</p>
              <time dateTime={e.at} className="shrink-0 text-[10px] text-dash-text-secondary">
                {dateTime(e.at)}
              </time>
            </div>
            {e.messages.map((m, j) => (
              <p key={`${j}-${m}`} className="text-[11px] leading-snug text-dash-text-secondary">
                {m}
              </p>
            ))}
          </div>
        </li>
      ))}
      {hidden > 0 ? (
        <li className="pl-6 pt-2 text-[11px] text-dash-text-secondary">
          +{hidden} earlier update{hidden > 1 ? "s" : ""}
        </li>
      ) : null}
    </ol>
  );
}
