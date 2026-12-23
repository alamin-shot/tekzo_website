import { CalendarPicker } from "@/Components/Affiliate/Tabs/DangerZoneTab/CalendarPicker";
import type { useDangerZoneTab } from "@/Components/Affiliate/Tabs/DangerZoneTab/hooks/useDangerZoneTab";

interface EasyAccessPremiumFieldProps {
  dangerZoneTab: ReturnType<typeof useDangerZoneTab>;
}

export default function EasyAccessPremiumField({ dangerZoneTab }: EasyAccessPremiumFieldProps) {
  const {
    isLight, reqHasExpiry, setReqHasExpiry, reqExpiresAt, setReqExpiresAt,
  } = dangerZoneTab;

  return (
    <div className={`pt-2 border-t space-y-2.5 ${
                isLight ? "border-slate-100" : "border-dash-border"
              }`}>
      <div className="flex items-center justify-between">
        <label className={`flex items-center gap-2 cursor-pointer select-none font-semibold ${
                    isLight ? "text-slate-700" : "text-dash-text-secondary"
                  }`}>
          <input
            type="checkbox"
            checked={reqHasExpiry}
            onChange={(e) => setReqHasExpiry(e.target.checked)}
            className={`w-4 h-4 rounded cursor-pointer accent-sky-500 ${
                        isLight ? "border-slate-300" : "bg-dash-surface border-dash-border"
                      }`}
          />
          <span>Activate Specific Expiry Date</span>
        </label>

        {reqHasExpiry && (
          <span className={`text-[11px] font-mono font-bold ${
                      isLight ? "text-sky-600" : "text-sky-400"
                    }`}>
            {reqExpiresAt || "Select date"}
          </span>
        )}
      </div>

      {reqHasExpiry && (
        <CalendarPicker
          selectedDate={reqExpiresAt}
          onSelectDate={setReqExpiresAt}
        />
      )}
    </div>
  );
}
