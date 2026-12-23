import type { CalendarPickerProps } from "@/types/props/affiliate";
import { useCalendarPicker } from "@/Components/Affiliate/Tabs/DangerZoneTab/CalendarPicker/hooks/useCalendarPicker";
import CalendarPickerPanel from "@/Components/Affiliate/Tabs/DangerZoneTab/CalendarPicker/CalendarPickerPanel";
import TodaySection from "@/Components/Affiliate/Tabs/DangerZoneTab/CalendarPicker/TodaySection";
import YearEndList from "@/Components/Affiliate/Tabs/DangerZoneTab/CalendarPicker/YearEndList";

// ─── Reusable Easy-Access Premium UI Calendar ───
export function CalendarPicker({ selectedDate, onSelectDate }: CalendarPickerProps) {
  const calendarPicker = useCalendarPicker({ selectedDate, onSelectDate });
  const {
    isLight, grid, setViewDate, formattedSelected, daysRemainingText, setPreset,
    setEndOfYear,
  } = calendarPicker;

  return (
    <div
      className={`rounded-2xl p-3.5 space-y-3 ${
        isLight
          ? "bg-slate-50 border border-slate-200 shadow-xs"
          : "bg-dash-surface/80 border border-dash-border shadow-inner"
      }`}
    >
      <TodaySection calendarPicker={calendarPicker} />

      <div className="grid grid-cols-7 gap-1 text-center">
        {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day, idx) => (
          <span
            key={day}
            className={`text-[10px] font-bold py-0.5 ${
              idx === 5 || idx === 6
                ? isLight
                  ? "text-rose-500 font-semibold"
                  : "text-rose-400/80"
                : isLight
                ? "text-slate-400"
                : "text-dash-text-muted"
            }`}
          >
            {day}
          </span>
        ))}
      </div>

      <CalendarPickerPanel
        grid={grid}
        selectedDate={selectedDate}
        onSelectDate={onSelectDate}
        setViewDate={setViewDate}
        isLight={isLight}
      />

      <YearEndList
        isLight={isLight}
        formattedSelected={formattedSelected}
        daysRemainingText={daysRemainingText}
        setPreset={setPreset}
        setEndOfYear={setEndOfYear}
      />
    </div>
  );
}
