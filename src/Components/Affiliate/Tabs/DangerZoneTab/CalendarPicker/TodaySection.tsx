import { Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import type { useCalendarPicker } from "@/Components/Affiliate/Tabs/DangerZoneTab/CalendarPicker/hooks/useCalendarPicker";

interface TodaySectionProps {
  calendarPicker: ReturnType<typeof useCalendarPicker>;
}

export default function TodaySection({ calendarPicker }: TodaySectionProps) {
  const {
    isLight, monthNames, viewDate, handleToday, handlePrev, handleNext,
  } = calendarPicker;

  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <Calendar
          className={`w-4 h-4 ${isLight ? "text-sky-600" : "text-sky-400"}`}
        />
        <span
          className={`text-xs font-bold tracking-wide ${
              isLight ? "text-slate-900" : "text-dash-text-primary"
            }`}
        >
          {monthNames[viewDate.getMonth()]} {viewDate.getFullYear()}
        </span>
      </div>
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={handleToday}
          className={`px-2 py-0.5 rounded-lg text-[10px] font-semibold border transition cursor-pointer ${
              isLight
                ? "text-slate-600 hover:text-slate-900 hover:bg-slate-200 border-slate-200"
                : "text-dash-text-muted hover:text-dash-text-primary hover:bg-dash-card border-dash-border/70"
            }`}
        >
          Today
        </button>
        <button
          type="button"
          onClick={handlePrev}
          className={`w-7 h-7 rounded-lg border flex items-center justify-center transition cursor-pointer ${
              isLight
                ? "bg-white hover:bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900"
                : "bg-dash-card hover:bg-dash-card-hover border-dash-border text-dash-text-muted hover:text-dash-text-primary"
            }`}
        >
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={handleNext}
          className={`w-7 h-7 rounded-lg border flex items-center justify-center transition cursor-pointer ${
              isLight
                ? "bg-white hover:bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900"
                : "bg-dash-card hover:bg-dash-card-hover border-dash-border text-dash-text-muted hover:text-dash-text-primary"
            }`}
        >
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
