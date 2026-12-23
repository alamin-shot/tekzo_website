import { Youtube } from "lucide-react";
import NotificationPreferencesFields from "@/Components/Affiliate/Tabs/ProfileTab/NotificationPreferencesFields";
import type { useProfileTab } from "@/Components/Affiliate/Tabs/ProfileTab/hooks/useProfileTab";

interface RightColumnFieldsProps {
  profileTab: ReturnType<typeof useProfileTab>;
}

export default function RightColumnFields({ profileTab }: RightColumnFieldsProps) {
  const {
    isLight, isEditing, socialChannel, setSocialChannel, website, setWebsite, niche,
    setNiche, notifications, setNotifications,
  } = profileTab;

  return (
    <div className={`rounded-3xl border p-6 space-y-4 ${
            isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-xs"
          }`}>
      <h3 className={`text-sm font-bold flex items-center gap-2 ${
              isLight ? "text-slate-900" : "text-dash-text-primary"
            }`}>
        <Youtube className="w-4 h-4 text-rose-500" />
        <span>Audience & Marketing Channels</span>
      </h3>

      <div className="space-y-3.5 text-xs">
        <div>
          <label className={`block font-semibold mb-1 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>
            Primary Social / YouTube Channel
          </label>
          <input
            type="text"
            disabled={!isEditing}
            value={socialChannel}
            onChange={(e) => setSocialChannel(e.target.value)}
            placeholder="https://youtube.com/@channel"
            className={`w-full px-3 py-2 rounded-xl border disabled:opacity-75 focus:outline-none transition ${
                    isLight
                      ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-sky-500"
                      : "bg-dash-surface border-dash-border text-dash-text-primary focus:border-dash-border-focus"
                  }`}
          />
        </div>

        <div>
          <label className={`block font-semibold mb-1 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>
            Blog / Review Website URL
          </label>
          <input
            type="url"
            disabled={!isEditing}
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            placeholder="https://techreviewsbd.com"
            className={`w-full px-3 py-2 rounded-xl border disabled:opacity-75 focus:outline-none transition ${
                    isLight
                      ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-sky-500"
                      : "bg-dash-surface border-dash-border text-dash-text-primary focus:border-dash-border-focus"
                  }`}
          />
        </div>

        <div>
          <label className={`block font-semibold mb-1 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>
            Content Niche & Specialization
          </label>
          <input
            type="text"
            disabled={!isEditing}
            value={niche}
            onChange={(e) => setNiche(e.target.value)}
            placeholder="Mechanical Keyboards, Audio Gear, Smartphones"
            className={`w-full px-3 py-2 rounded-xl border disabled:opacity-75 focus:outline-none transition ${
                    isLight
                      ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-sky-500"
                      : "bg-dash-surface border-dash-border text-dash-text-primary focus:border-dash-border-focus"
                  }`}
          />
        </div>

        <NotificationPreferencesFields
          isLight={isLight}
          isEditing={isEditing}
          notifications={notifications}
          setNotifications={setNotifications}
        />
      </div>
    </div>
  );
}
