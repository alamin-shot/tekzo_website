import { Edit2, Loader2, Check } from "lucide-react";
import type { useProfileTab } from "@/Components/Affiliate/Tabs/ProfileTab/hooks/useProfileTab";

interface ProfileTabHeaderProps {
  profileTab: ReturnType<typeof useProfileTab>;
}

export default function ProfileTabHeader({ profileTab }: ProfileTabHeaderProps) {
  const {
    isLight, profile, isEditing, handleStartEdit, handleCancelEdit, handleSaveSubmit,
    loading,
  } = profileTab;

  return (
    <div className={`rounded-3xl border p-6 relative overflow-hidden ${
        isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-xs"
      }`}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-sky-500 via-blue-600 to-indigo-600 text-white flex items-center justify-center font-black text-xl shadow-[0_4px_20px_rgba(56,189,248,0.35)] ios-squircle">
            {profile?.name
              ? profile.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .slice(0, 2)
              : "AP"}
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h2 className={`text-xl font-black ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                {profile?.name}
              </h2>
              <span className={`text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full border ${
                  isLight ? "bg-sky-50 text-sky-700 border-sky-200" : "bg-sky-500/15 text-sky-400 border-sky-500/30"
                }`}>
                {profile?.tier}
              </span>
            </div>
            <p className={`text-xs ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
              Partner ID: <span className={`font-mono font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>{profile?.id}</span> • Member since {profile?.joinedDate || "Jan 2026"}
            </p>
          </div>
        </div>

        {!isEditing ? (
          <button
            type="button"
            onClick={handleStartEdit}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 text-white text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-lg self-start sm:self-auto"
          >
            <Edit2 className="w-4 h-4" />
            <span>Edit Profile</span>
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCancelEdit}
              className={`px-3.5 py-2 rounded-xl border text-xs font-semibold cursor-pointer transition ${
                  isLight
                    ? "bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-700"
                    : "bg-dash-surface border-dash-border text-dash-text-secondary"
                }`}
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSaveSubmit}
              disabled={loading}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-lg"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
              <span>Save Changes</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
