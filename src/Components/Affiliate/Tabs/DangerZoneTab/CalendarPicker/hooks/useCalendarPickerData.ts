import { useAffiliate } from "@/context/AffiliateContext";
import { useState } from "react";

interface UseCalendarPickerDataParams {
  selectedDate: string;
}

export function useCalendarPickerData({ selectedDate }: UseCalendarPickerDataParams) {
  const { theme } = useAffiliate();
  const isLight = theme === "light";
  const [viewDate, setViewDate] = useState(() => {
    if (selectedDate) {
      const parts = String(selectedDate).split("-");
      if (parts.length === 3) {
        const y = Number(parts[0]);
        const m = Number(parts[1]) - 1;
        if (!isNaN(y) && !isNaN(m)) return new Date(y, m, 1);
      }
    }
    return new Date(2026, 11, 1);
  });

  const [prevDate, setPrevDate] = useState(selectedDate);
  if (selectedDate !== prevDate) {
    setPrevDate(selectedDate);
    if (selectedDate) {
      const parts = String(selectedDate).split("-");
      if (parts.length === 3) {
        const y = Number(parts[0]);
        const m = Number(parts[1]) - 1;
        if (!isNaN(y) && !isNaN(m)) setViewDate(new Date(y, m, 1));
      }
    }
  }

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];

  return { viewDate, setViewDate, isLight, monthNames };
}
