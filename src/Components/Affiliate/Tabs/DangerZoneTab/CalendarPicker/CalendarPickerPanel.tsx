import type { useCalendarPicker } from "@/Components/Affiliate/Tabs/DangerZoneTab/CalendarPicker/hooks/useCalendarPicker";

type CalendarPickerPanelProps = Pick<
  ReturnType<typeof useCalendarPicker>,
  | "grid" | "setViewDate" | "isLight"
> & {
  selectedDate: string;
  onSelectDate: (date: string) => void;
};

export default function CalendarPickerPanel({ grid, selectedDate, onSelectDate, setViewDate, isLight }: CalendarPickerPanelProps) {
  return (
    <div className="grid grid-cols-7 gap-1 text-center">
      {grid.map((cell, idx) => {
        const isSelected = selectedDate === cell.dateStr;
        return (
          <button
            key={`${cell.dateStr}-${idx}`}
            type="button"
            onClick={() => {
              onSelectDate(cell.dateStr);
              if (!cell.isCurrentMonth) {
                const [y, m] = cell.dateStr.split("-").map(Number);
                setViewDate(new Date(y, m - 1, 1));
              }
            }}
            className={`h-8 rounded-xl text-xs font-semibold flex flex-col items-center justify-center relative transition cursor-pointer select-none ${
                isSelected
                  ? "bg-gradient-to-r from-blue-600 to-sky-500 text-white font-black shadow-md shadow-sky-500/30 scale-105 z-10 ring-2 ring-sky-400/50"
                  : cell.isCurrentMonth
                  ? cell.isToday
                    ? isLight
                      ? "bg-sky-100 text-sky-700 border border-sky-300 font-bold"
                      : "bg-sky-500/15 text-sky-400 border border-sky-500/30 hover:bg-sky-500/25 font-bold"
                    : isLight
                    ? "text-slate-800 hover:bg-white hover:text-sky-600 hover:shadow-xs"
                    : "text-dash-text-primary hover:bg-dash-card hover:text-sky-400"
                  : isLight
                  ? "text-slate-300 hover:text-slate-500 hover:bg-slate-100"
                  : "text-dash-text-muted/40 hover:text-dash-text-muted hover:bg-dash-card/40"
              }`}
          >
            <span>{cell.day}</span>
            {cell.isToday && !isSelected && (
              <span
                className={`w-1 h-1 rounded-full absolute bottom-1 ${
                    isLight ? "bg-sky-600" : "bg-sky-400"
                  }`}
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
