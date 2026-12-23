import { AvatarDisplay } from "@/Components/Dashboard/Profile/AvatarDisplay";
import { nodeOf } from "@/lib/render";
import { rec } from "@/lib/json";
import { FiAward, FiShield } from "react-icons/fi";
import ProfileFieldList from "@/Components/Dashboard/Profile/ProfileFieldList";
import ConnectedAccounts from "@/Components/Dashboard/Profile/ConnectedAccounts";
import type { useProfileView } from "@/Components/Dashboard/Profile/hooks/useProfileView";

interface ProfileContentProps {
  profileView: ReturnType<typeof useProfileView>;
}

export default function ProfileContent({ profileView }: ProfileContentProps) {
  const { setIsModalOpen, sharedAvatarProps, user } = profileView;

  return (
    <div className="space-y-6">
      {/* Top Profile Summary Card */}
      <section className="relative overflow-hidden bg-white dark:bg-[#0f182c] rounded-3xl border border-slate-200/80 dark:border-white/[0.08] shadow-xs p-6 lg:p-8 flex flex-col sm:flex-row items-center gap-6">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#02a98e]/5 dark:bg-[#02a98e]/10 rounded-full blur-3xl pointer-events-none -mr-10 -mt-10" />

        <div
          className="shrink-0 cursor-pointer transition-transform hover:scale-105 active:scale-95 relative group"
          onClick={() => setIsModalOpen(true)}
          title="Click to expand avatar"
        >
          <AvatarDisplay
            sizeClass="w-24 h-24 lg:w-28 lg:h-28 ring-4 ring-slate-100 dark:ring-white/[0.06]"
            iconSize={40}
            {...sharedAvatarProps}
          />
          <div className="absolute inset-0 rounded-full bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-bold">
            View
          </div>
        </div>

        <div className="text-center sm:text-left flex-1 relative z-10">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 mb-1.5">
            <h2 className="text-xl lg:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
              {nodeOf(rec(user)?.name)}
            </h2>
            {rec(rec(user)?.elite)?.is_elite ? (
              <span className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400">
                <FiAward className="w-3 h-3" />
                {nodeOf(rec(rec(user)?.elite)?.current_tier || "Elite Member")}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-[#02a98e]/10 border border-[#02a98e]/20 text-dash-accent-strong">
                <FiShield className="w-3 h-3" />
                Member
              </span>
            )}
          </div>

          <p className="text-sm text-slate-600 dark:text-slate-300 font-medium">
            {nodeOf(rec(user)?.email)}
          </p>
          {nodeOf(rec(user)?.phone && (
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
              {nodeOf(rec(user)?.phone)}
            </p>
          ))}
        </div>
      </section>

      {/* Details Section */}
      <section className="bg-white dark:bg-[#0f182c] rounded-3xl border border-slate-200/80 dark:border-white/[0.08] shadow-xs p-6 lg:p-8">
        <div className="flex items-center justify-between mb-7 pb-3 border-b border-slate-100 dark:border-white/[0.06]">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Personal Credentials
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Verified identification and security settings
            </p>
          </div>
        </div>

        <ProfileFieldList profileView={profileView} />
      </section>

      <ConnectedAccounts />
    </div>
  );
}
