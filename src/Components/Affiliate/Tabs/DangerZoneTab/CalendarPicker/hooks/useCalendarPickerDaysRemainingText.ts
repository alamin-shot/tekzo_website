import { useMemo, type SyntheticEvent } from "react";
import type { useCalendarPickerData } from "@/Components/Affiliate/Tabs/DangerZoneTab/CalendarPicker/hooks/useCalendarPickerData";

type UseCalendarPickerDaysRemainingTextParams = Pick<ReturnType<typeof useCalendarPickerData>, "setViewDate"> & {
  selectedDate: string;
  onSelectDate: (date: string) => void;
};

export function useCalendarPickerDaysRemainingText({ selectedDate, setViewDate, onSelectDate }: UseCalendarPickerDaysRemainingTextParams) {
  const daysRemainingText = useMemo(() => {
    if (!selectedDate) return null;
    try {
      const parts = String(selectedDate).split("-");
      if (parts.length === 3) {
        const target = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const diffMs = target.getTime() - today.getTime();
        const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
        if (diffDays < 0) return `${Math.abs(diffDays)}d ago`;
        if (diffDays === 0) return "Today";
        if (diffDays === 1) return "Tomorrow";
        return `${diffDays}d left`;
      }
      return null;
    } catch {
      return null;
    }
  }, [selectedDate]);

  const handlePrev = (e?: SyntheticEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setViewDate((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
  };
  const handleNext = (e?: SyntheticEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setViewDate((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
  };
  const handleToday = (e?: SyntheticEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    const today = new Date();
    setViewDate(new Date(today.getFullYear(), today.getMonth(), 1));
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    onSelectDate(`${today.getFullYear()}-${mm}-${dd}`);
  };

  const setPreset = (days: number) => {
    const target = new Date();
    target.setDate(target.getDate() + days);
    const mm = String(target.getMonth() + 1).padStart(2, "0");
    const dd = String(target.getDate()).padStart(2, "0");
    const dateStr = `${target.getFullYear()}-${mm}-${dd}`;
    onSelectDate(dateStr);
    setViewDate(new Date(target.getFullYear(), target.getMonth(), 1));
  };

  const setEndOfYear = () => {
    const now = new Date();
    const dateStr = `${now.getFullYear()}-12-31`;
    onSelectDate(dateStr);
    setViewDate(new Date(now.getFullYear(), 11, 1));
  };

  return { handleToday, handlePrev, handleNext, daysRemainingText, setPreset, setEndOfYear };
}
