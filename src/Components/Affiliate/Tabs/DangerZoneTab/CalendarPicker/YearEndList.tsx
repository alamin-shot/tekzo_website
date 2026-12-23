import type { useCalendarPicker } from "@/Components/Affiliate/Tabs/DangerZoneTab/CalendarPicker/hooks/useCalendarPicker";

type YearEndListProps = Pick<
  ReturnType<typeof useCalendarPicker>,
  | "isLight" | "formattedSelected" | "setPreset" | "setEndOfYear"
> & {
  daysRemainingText: string | null;
};

export default function YearEndList({
  isLight,
  formattedSelected,
  daysRemainingText,
  setPreset,
  setEndOfYear,
}: YearEndListProps) {
  return (
    <div
      className={`pt-2.5 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
          isLight ? "border-slate-200" : "border-dash-border/70"
        }`}
    >
      <div className="flex items-center gap-2 min-w-0">
        <span
          className={`text-[11px] font-bold truncate ${
              isLight ? "text-sky-700" : "text-sky-400"
            }`}
        >
          {formattedSelected}
        </span>
        {daysRemainingText && (
          <span
            className={`text-[10px] px-2 py-0.5 rounded-full font-mono shrink-0 border ${
                isLight
                  ? "bg-sky-50 border-sky-200 text-sky-700 font-semibold"
                  : "bg-sky-500/10 border-sky-500/20 text-sky-300"
              }`}
          >
            {daysRemainingText}
          </span>
        )}
      </div>
      <div className="flex items-center gap-1.5 flex-wrap">
        {[
          { label: "+7D", days: 7 },
          { label: "+30D", days: 30 },
          { label: "+90D", days: 90 },
        ].map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => setPreset(p.days)}
            className={`px-2 py-1 rounded-lg border text-[10px] font-bold transition cursor-pointer ${
                isLight
                  ? "bg-white hover:bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900"
                  : "bg-dash-card hover:bg-dash-card-hover border-dash-border text-dash-text-muted hover:text-dash-text-primary"
              }`}
          >
            {p.label}
          </button>
        ))}
        <button
          type="button"
          onClick={setEndOfYear}
          className={`px-2 py-1 rounded-lg border text-[10px] font-bold transition cursor-pointer ${
              isLight
                ? "bg-white hover:bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900"
                : "bg-dash-card hover:bg-dash-card-hover border-dash-border text-dash-text-muted hover:text-dash-text-primary"
            }`}
        >
          Year End
        </button>
      </div>
    </div>
  );
}
