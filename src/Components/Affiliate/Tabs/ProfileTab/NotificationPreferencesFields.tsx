import type { useProfileTab } from "@/Components/Affiliate/Tabs/ProfileTab/hooks/useProfileTab";

type NotificationPreferencesFieldsProps = Pick<
  ReturnType<typeof useProfileTab>,
  | "isLight" | "isEditing" | "notifications" | "setNotifications"
>;

export default function NotificationPreferencesFields({ isLight, isEditing, notifications, setNotifications }: NotificationPreferencesFieldsProps) {
  return (
    <div className="pt-2">
      <label className={`block font-semibold mb-2 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>
        Notification Preferences
      </label>
      <div className="space-y-2">
        <label className={`flex items-center gap-2 cursor-pointer ${isLight ? "text-slate-600" : "text-dash-text-muted"}`}>
          <input
            type="checkbox"
            disabled={!isEditing}
            checked={notifications.orderAlerts !== false}
            onChange={(e) =>
              setNotifications((prev) => ({ ...prev, orderAlerts: e.target.checked }))
            }
            className="rounded border-slate-300"
          />
          <span>Instant email alert when a customer purchase is attributed</span>
        </label>

        <label className={`flex items-center gap-2 cursor-pointer ${isLight ? "text-slate-600" : "text-dash-text-muted"}`}>
          <input
            type="checkbox"
            disabled={!isEditing}
            checked={notifications.payoutAlerts !== false}
            onChange={(e) =>
              setNotifications((prev) => ({ ...prev, payoutAlerts: e.target.checked }))
            }
            className="rounded border-slate-300"
          />
          <span>Disbursement confirmation and transaction receipts</span>
        </label>
      </div>
    </div>
  );
}
