import { User } from "lucide-react";
import ContactEmailFields from "@/Components/Affiliate/Tabs/ProfileTab/ContactEmailFields";
import type { useProfileTab } from "@/Components/Affiliate/Tabs/ProfileTab/hooks/useProfileTab";

interface LeftColumnFieldsProps {
  profileTab: ReturnType<typeof useProfileTab>;
}

export default function LeftColumnFields({ profileTab }: LeftColumnFieldsProps) {
  const {
    isLight, isEditing, name, setName, companyName, setCompanyName, taxId, setTaxId,
  } = profileTab;

  return (
    <div className={`rounded-3xl border p-6 space-y-4 ${
            isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-xs"
          }`}>
      <h3 className={`text-sm font-bold flex items-center gap-2 ${
              isLight ? "text-slate-900" : "text-dash-text-primary"
            }`}>
        <User className={`w-4 h-4 ${isLight ? "text-sky-600" : "text-sky-400"}`} />
        <span>Contact & Identity Details</span>
      </h3>

      <div className="space-y-3.5 text-xs">
        <div>
          <label className={`block font-semibold mb-1 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>
            Full Legal Name
          </label>
          <input
            type="text"
            disabled={!isEditing}
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={`w-full px-3 py-2 rounded-xl border disabled:opacity-75 focus:outline-none transition ${
                    isLight
                      ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-sky-500"
                      : "bg-dash-surface border-dash-border text-dash-text-primary focus:border-dash-border-focus"
                  }`}
          />
        </div>

        <ContactEmailFields profileTab={profileTab} />

        <div>
          <label className={`block font-semibold mb-1 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>
            Company / Organization (Optional)
          </label>
          <input
            type="text"
            disabled={!isEditing}
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="e.g. Tech Studio Media BD"
            className={`w-full px-3 py-2 rounded-xl border disabled:opacity-75 focus:outline-none transition ${
                    isLight
                      ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-sky-500"
                      : "bg-dash-surface border-dash-border text-dash-text-primary focus:border-dash-border-focus"
                  }`}
          />
        </div>

        <div>
          <label className={`block font-semibold mb-1 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>
            National ID / Tax Identifier (Optional)
          </label>
          <input
            type="text"
            disabled={!isEditing}
            value={taxId}
            onChange={(e) => setTaxId(e.target.value)}
            placeholder="NID / TIN number"
            className={`w-full px-3 py-2 rounded-xl border font-mono disabled:opacity-75 focus:outline-none transition ${
                    isLight
                      ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-sky-500"
                      : "bg-dash-surface border-dash-border text-dash-text-primary focus:border-dash-border-focus"
                  }`}
          />
        </div>
      </div>
    </div>
  );
}
