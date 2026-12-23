import { CalendarPicker } from "@/Components/Affiliate/Tabs/DangerZoneTab/CalendarPicker";
import type { useDangerZoneTab } from "@/Components/Affiliate/Tabs/DangerZoneTab/hooks/useDangerZoneTab";

type ExpiryDateCalendarPickerProps = Pick<
  ReturnType<typeof useDangerZoneTab>,
  | "isLight" | "editCouponModal" | "setEditCouponModal"
>;

export default function ExpiryDateCalendarPicker({ isLight, editCouponModal, setEditCouponModal }: ExpiryDateCalendarPickerProps) {
  return (
    <div
      className={`pt-2 border-t space-y-2.5 ${
                  isLight ? "border-slate-100" : "border-dash-border"
                }`}
    >
      <div className="flex items-center justify-between">
        <label
          className={`flex items-center gap-2 cursor-pointer select-none font-semibold ${
                      isLight ? "text-slate-700" : "text-dash-text-secondary"
                    }`}
        >
          <input
            type="checkbox"
            checked={editCouponModal.hasExpiry}
            onChange={(e) =>
              setEditCouponModal((prev) => ({
                ...prev,
                hasExpiry: e.target.checked,
              }))
            }
            className="w-4 h-4 rounded text-sky-600 bg-dash-surface border-dash-border cursor-pointer accent-sky-500"
          />
          <span>Activate Specific Expiry Date</span>
        </label>

        {editCouponModal.hasExpiry && (
          <span
            className={`text-[11px] font-mono font-bold ${
                        isLight ? "text-sky-700" : "text-sky-400"
                      }`}
          >
            {editCouponModal.expiresAt || "Select date"}
          </span>
        )}
      </div>

      {editCouponModal.hasExpiry && (
        <CalendarPicker
          selectedDate={editCouponModal.expiresAt}
          onSelectDate={(d: string) =>
            setEditCouponModal((prev) => ({ ...prev, expiresAt: d }))
          }
        />
      )}
    </div>
  );
}
