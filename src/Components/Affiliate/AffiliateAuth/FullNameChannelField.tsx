import type { useAffiliateAuth } from "@/Components/Affiliate/AffiliateAuth/hooks/useAffiliateAuth";

type FullNameChannelFieldProps = Pick<
  ReturnType<typeof useAffiliateAuth>,
  | "isLight" | "regName" | "setRegName"
>;

export default function FullNameChannelField({ isLight, regName, setRegName }: FullNameChannelFieldProps) {
  return (
    <div>
      <label className={`block text-xs font-semibold mb-1 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>Full Name / Channel Name</label>
      <input
        type="text"
        required
        value={regName}
        onChange={(e) => setRegName(e.target.value)}
        placeholder="Tech Explorer BD"
        className={`w-full px-4 py-2 rounded-xl text-xs focus:outline-none transition border ${
                    isLight
                      ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                      : "bg-dash-surface border-dash-border text-dash-text-primary focus:border-dash-border-focus"
                  }`}
      />
    </div>
  );
}
