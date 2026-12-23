import type { useAffiliateAuth } from "@/Components/Affiliate/AffiliateAuth/hooks/useAffiliateAuth";

interface EmailFieldsProps {
  affiliateAuth: ReturnType<typeof useAffiliateAuth>;
}

export default function EmailFields({ affiliateAuth }: EmailFieldsProps) {
  const { isLight, regEmail, setRegEmail, regPhone, setRegPhone } = affiliateAuth;

  return (
    <div className="grid grid-cols-2 gap-2.5">
      <div>
        <label className={`block text-xs font-semibold mb-1 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>Email</label>
        <input
          type="email"
          required
          value={regEmail}
          onChange={(e) => setRegEmail(e.target.value)}
          placeholder="partner@gmail.com"
          className={`w-full px-3 py-2 rounded-xl text-xs focus:outline-none transition border ${
                      isLight
                        ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                        : "bg-dash-surface border-dash-border text-dash-text-primary focus:border-dash-border-focus"
                    }`}
        />
      </div>
      <div>
        <label className={`block text-xs font-semibold mb-1 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>Mobile No</label>
        <input
          type="tel"
          required
          value={regPhone}
          onChange={(e) => setRegPhone(e.target.value)}
          placeholder="+8801700..."
          className={`w-full px-3 py-2 rounded-xl text-xs focus:outline-none transition border ${
                      isLight
                        ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                        : "bg-dash-surface border-dash-border text-dash-text-primary focus:border-dash-border-focus"
                    }`}
        />
      </div>
    </div>
  );
}
