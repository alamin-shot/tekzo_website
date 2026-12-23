import { useMemo } from "react";
import type { useCalendarPickerData } from "@/Components/Affiliate/Tabs/DangerZoneTab/CalendarPicker/hooks/useCalendarPickerData";

type UseCalendarPickerGridParams = Pick<ReturnType<typeof useCalendarPickerData>, "viewDate"> & {
  selectedDate: string;
};

export function useCalendarPickerGrid({ viewDate, selectedDate }: UseCalendarPickerGridParams) {
  const grid = useMemo(() => {
    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();
    const firstDayOfWeek = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();
    const prevMonthTotalDays = new Date(year, month, 0).getDate();
    const cells = [];

    for (let i = firstDayOfWeek - 1; i >= 0; i--) {
      const dayNum = prevMonthTotalDays - i;
      const prevDate = new Date(year, month - 1, dayNum);
      const mm = String(prevDate.getMonth() + 1).padStart(2, "0");
      const dd = String(dayNum).padStart(2, "0");
      cells.push({
        day: dayNum,
        dateStr: `${prevDate.getFullYear()}-${mm}-${dd}`,
        isCurrentMonth: false,
      });
    }

    const today = new Date();
    const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

    for (let d = 1; d <= totalDays; d++) {
      const mm = String(month + 1).padStart(2, "0");
      const dd = String(d).padStart(2, "0");
      const dateStr = `${year}-${mm}-${dd}`;
      cells.push({
        day: d,
        dateStr,
        isCurrentMonth: true,
        isToday: dateStr === todayStr,
      });
    }

    const remaining = (7 - (cells.length % 7)) % 7;
    for (let n = 1; n <= remaining; n++) {
      const nextDate = new Date(year, month + 1, n);
      const mm = String(nextDate.getMonth() + 1).padStart(2, "0");
      const dd = String(n).padStart(2, "0");
      cells.push({
        day: n,
        dateStr: `${nextDate.getFullYear()}-${mm}-${dd}`,
        isCurrentMonth: false,
      });
    }
    return cells;
  }, [viewDate]);

  const formattedSelected = useMemo(() => {
    if (!selectedDate) return "No date selected";
    try {
      const parts = String(selectedDate).split("-");
      if (parts.length === 3) {
        const dateObj = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
        return dateObj.toLocaleDateString("en-US", {
          weekday: "short",
          month: "short",
          day: "numeric",
          year: "numeric",
        });
      }
      return selectedDate;
    } catch {
      return selectedDate;
    }
  }, [selectedDate]);

  return { grid, formattedSelected };
}
