import type { useProfileTab } from "@/Components/Affiliate/Tabs/ProfileTab/hooks/useProfileTab";

interface ContactEmailFieldsProps {
  profileTab: ReturnType<typeof useProfileTab>;
}

export default function ContactEmailFields({ profileTab }: ContactEmailFieldsProps) {
  const { isLight, isEditing, email, setEmail, phone, setPhone } = profileTab;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <div>
        <label className={`block font-semibold mb-1 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>
          Contact Email
        </label>
        <input
          type="email"
          disabled={!isEditing}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={`w-full px-3 py-2 rounded-xl border disabled:opacity-75 focus:outline-none transition ${
                      isLight
                        ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-sky-500"
                        : "bg-dash-surface border-dash-border text-dash-text-primary focus:border-dash-border-focus"
                    }`}
        />
      </div>
      <div>
        <label className={`block font-semibold mb-1 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>
          Phone / WhatsApp
        </label>
        <input
          type="tel"
          disabled={!isEditing}
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className={`w-full px-3 py-2 rounded-xl border disabled:opacity-75 focus:outline-none transition ${
                      isLight
                        ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-sky-500"
                        : "bg-dash-surface border-dash-border text-dash-text-primary focus:border-dash-border-focus"
                    }`}
        />
      </div>
    </div>
  );
}
