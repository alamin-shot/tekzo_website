import { useCalendarPickerData } from "@/hooks/Affiliate/Tabs/DangerZoneTab/CalendarPicker/useCalendarPickerData";
import { useCalendarPickerGrid } from "@/hooks/Affiliate/Tabs/DangerZoneTab/CalendarPicker/useCalendarPickerGrid";
import { useCalendarPickerDaysRemainingText } from "@/hooks/Affiliate/Tabs/DangerZoneTab/CalendarPicker/useCalendarPickerDaysRemainingText";

interface UseCalendarPickerParams {
  selectedDate: string;
  onSelectDate: (date: string) => void;
}

export function useCalendarPicker({ selectedDate, onSelectDate }: UseCalendarPickerParams) {
  const { viewDate, setViewDate, isLight, monthNames } = useCalendarPickerData({ selectedDate });

  const { grid, formattedSelected } = useCalendarPickerGrid({ viewDate, selectedDate });

  const { handleToday, handlePrev, handleNext, daysRemainingText, setPreset, setEndOfYear } = useCalendarPickerDaysRemainingText({ selectedDate, setViewDate, onSelectDate });

  return {
    isLight, monthNames, viewDate, handleToday, handlePrev, handleNext, grid, setViewDate,
    formattedSelected, daysRemainingText, setPreset, setEndOfYear,
  };
}
