import type { useAffiliateBottomNav } from "@/Components/Affiliate/AffiliateBottomNav/hooks/useAffiliateBottomNav";

type ProfileButtonProps = Pick<
  ReturnType<typeof useAffiliateBottomNav>,
  | "handleNav" | "isProfile" | "isLight" | "avatarInitials"
>;

export default function ProfileButton({ handleNav, isProfile, isLight, avatarInitials }: ProfileButtonProps) {
  return (
    <button
      type="button"
      onClick={() => handleNav("/affiliate-program/profile")}
      className={`flex flex-col items-center justify-center py-1 px-1 rounded-xl transition-all cursor-pointer relative ${
            isProfile
              ? isLight ? "text-sky-600 font-bold" : "text-sky-400 font-bold"
              : isLight ? "text-slate-500 hover:text-slate-900" : "text-dash-text-muted hover:text-dash-text-secondary"
          }`}
    >
      <div
        className={`w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-black transition-all duration-200 border-2 shadow-xs ${
              isProfile
                ? isLight
                  ? "bg-gradient-to-tr from-sky-500 to-blue-600 text-white border-sky-300 ring-2 ring-sky-400/25 scale-105"
                  : "bg-gradient-to-tr from-sky-500 to-blue-600 text-white border-sky-400 ring-2 ring-sky-400/30 scale-105"
                : isLight
                  ? "bg-slate-200 text-slate-700 border-slate-300 hover:border-slate-400"
                  : "bg-gradient-to-tr from-blue-700 to-slate-700 text-slate-200 border-transparent hover:border-dash-border"
            }`}
      >
        {avatarInitials}
      </div>
      <span className="text-[10px] tracking-tight mt-1">Profile</span>
      {isProfile && (
        <span
          className={`absolute -bottom-0.5 w-1.5 h-1.5 rounded-full ${
                isLight ? "bg-sky-500 shadow-[0_0_6px_rgba(14,165,233,0.5)]" : "bg-sky-400 shadow-[0_0_6px_rgba(56,189,248,0.8)]"
              }`}
        />
      )}
    </button>
  );
}
