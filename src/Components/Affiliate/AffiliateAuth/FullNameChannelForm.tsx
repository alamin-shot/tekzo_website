import FullNameChannelField from "@/Components/Affiliate/AffiliateAuth/FullNameChannelField";
import EmailFields from "@/Components/Affiliate/AffiliateAuth/EmailFields";
import PrimaryPromotionalChannelField from "@/Components/Affiliate/AffiliateAuth/PrimaryPromotionalChannelField";
import { Loader2 } from "lucide-react";
import type { useAffiliateAuth } from "@/Components/Affiliate/AffiliateAuth/hooks/useAffiliateAuth";

interface FullNameChannelFormProps {
  affiliateAuth: ReturnType<typeof useAffiliateAuth>;
}

export default function FullNameChannelForm({ affiliateAuth }: FullNameChannelFormProps) {
  const {
    handleRegisterSubmit, isLight, regName, setRegName, regChannel, setRegChannel,
    regChannelUrl, setRegChannelUrl, regCode, setRegCode, agreeTerms, setAgreeTerms,
    loading,
  } = affiliateAuth;

  return (
    <form onSubmit={handleRegisterSubmit} className="space-y-3.5">
      <FullNameChannelField
        isLight={isLight}
        regName={regName}
        setRegName={setRegName}
      />

      <EmailFields affiliateAuth={affiliateAuth} />

      <PrimaryPromotionalChannelField
        isLight={isLight}
        regChannel={regChannel}
        setRegChannel={setRegChannel}
      />

      <div>
        <label className={`block text-xs font-semibold mb-1 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>Channel URL / Profile Link</label>
        <input
          type="url"
          value={regChannelUrl}
          onChange={(e) => setRegChannelUrl(e.target.value)}
          placeholder="https://youtube.com/@channel"
          className={`w-full px-4 py-2 rounded-xl text-xs focus:outline-none transition border ${
                    isLight
                      ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                      : "bg-dash-surface border-dash-border text-dash-text-primary focus:border-dash-border-focus"
                  }`}
        />
      </div>

      <div>
        <label className={`block text-xs font-semibold mb-1 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>Preferred Referral Code (Optional)</label>
        <input
          type="text"
          value={regCode}
          onChange={(e) => setRegCode(e.target.value.toUpperCase())}
          placeholder="e.g. TECHDEAL"
          className={`w-full px-4 py-2 rounded-xl text-xs focus:outline-none transition uppercase font-mono border ${
                    isLight
                      ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                      : "bg-dash-surface border-dash-border text-dash-text-primary focus:border-dash-border-focus"
                  }`}
        />
      </div>

      <div className="pt-1">
        <label className={`flex items-start gap-2 cursor-pointer text-[11px] ${isLight ? "text-slate-600" : "text-dash-text-muted"}`}>
          <input
            type="checkbox"
            checked={agreeTerms}
            onChange={(e) => setAgreeTerms(e.target.checked)}
            className={`mt-0.5 rounded ${isLight ? "border-slate-300 text-sky-600 focus:ring-sky-500" : "border-dash-border"}`}
          />
          <span>I agree to the Tekzo Affiliate Operating Agreement and Code of Conduct.</span>
        </label>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 text-white font-bold text-xs shadow-lg transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
      >
        {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Submit Application"}
      </button>
    </form>
  );
}
