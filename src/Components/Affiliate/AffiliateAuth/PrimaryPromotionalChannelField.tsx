import type { useAffiliateAuth } from "@/Components/Affiliate/AffiliateAuth/hooks/useAffiliateAuth";

type PrimaryPromotionalChannelFieldProps = Pick<
  ReturnType<typeof useAffiliateAuth>,
  | "isLight" | "regChannel" | "setRegChannel"
>;

export default function PrimaryPromotionalChannelField({ isLight, regChannel, setRegChannel }: PrimaryPromotionalChannelFieldProps) {
  return (
    <div>
      <label className={`block text-xs font-semibold mb-1 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>Primary Promotional Channel</label>
      <select
        value={regChannel}
        onChange={(e) => setRegChannel(e.target.value)}
        className={`w-full px-3 py-2 rounded-xl text-xs focus:outline-none transition border ${
                    isLight
                      ? "bg-slate-50 border-slate-200 text-slate-900 focus:bg-white focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                      : "bg-dash-surface border-dash-border text-dash-text-primary focus:border-dash-border-focus"
                  }`}
      >
        <option value="YouTube Creator">YouTube Tech Creator</option>
        <option value="Facebook Group">Facebook Tech Community</option>
        <option value="Instagram / TikTok">Instagram / Short Video</option>
        <option value="Blog / Website">Tech Blog / Deals Portal</option>
        <option value="Discord / Telegram">Discord / Telegram Group</option>
      </select>
    </div>
  );
}
