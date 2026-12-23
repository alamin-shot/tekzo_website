import { useCalendarPickerData } from "@/Components/Affiliate/Tabs/DangerZoneTab/CalendarPicker/hooks/useCalendarPickerData";
import { useCalendarPickerGrid } from "@/Components/Affiliate/Tabs/DangerZoneTab/CalendarPicker/hooks/useCalendarPickerGrid";
import { useCalendarPickerDaysRemainingText } from "@/Components/Affiliate/Tabs/DangerZoneTab/CalendarPicker/hooks/useCalendarPickerDaysRemainingText";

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
