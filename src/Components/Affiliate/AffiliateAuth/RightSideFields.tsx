import { AlertCircle } from "lucide-react";
import PartnerEmailForm from "@/Components/Affiliate/AffiliateAuth/PartnerEmailForm";
import FullNameChannelForm from "@/Components/Affiliate/AffiliateAuth/FullNameChannelForm";
import type { useAffiliateAuth } from "@/Components/Affiliate/AffiliateAuth/hooks/useAffiliateAuth";

interface RightSideFieldsProps {
  affiliateAuth: ReturnType<typeof useAffiliateAuth>;
}

export default function RightSideFields({ affiliateAuth }: RightSideFieldsProps) {
  const { isLight, setAuthMode, setError, authMode, error } = affiliateAuth;

  return (
    <div className={`w-full max-w-md rounded-3xl border p-6 sm:p-8 shadow-2xl space-y-6 ${isLight ? "bg-white border-slate-200 shadow-slate-200/50" : "bg-dash-card border-dash-border"}`}>
      {/* Segmented iOS Toggle */}
      <div className={`ios-segmented-control w-full flex justify-between p-1 border rounded-2xl ${isLight ? "bg-slate-100 border-slate-200" : "bg-dash-surface border-dash-border"}`}>
        <button
          type="button"
          onClick={() => {
            setAuthMode("login");
            setError("");
          }}
          className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                authMode === "login"
                  ? isLight
                    ? "bg-white text-slate-900 shadow-sm"
                    : "bg-dash-card text-dash-text-primary shadow-sm"
                  : isLight
                    ? "text-slate-500 hover:text-slate-900"
                    : "text-dash-text-muted hover:text-dash-text-primary"
              }`}
        >
          Sign In
        </button>
        <button
          type="button"
          onClick={() => {
            setAuthMode("register");
            setError("");
          }}
          className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                authMode === "register"
                  ? isLight
                    ? "bg-white text-slate-900 shadow-sm"
                    : "bg-dash-card text-dash-text-primary shadow-sm"
                  : isLight
                    ? "text-slate-500 hover:text-slate-900"
                    : "text-dash-text-muted hover:text-dash-text-primary"
              }`}
        >
          Register Partner
        </button>
      </div>

      {error && (
        <div className={`p-3.5 rounded-xl border text-xs flex items-center gap-2 ${isLight ? "bg-rose-50 border-rose-200 text-rose-700" : "bg-rose-500/15 border-rose-500/30 text-rose-400"}`}>
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {authMode === "login" ? (
        <PartnerEmailForm affiliateAuth={affiliateAuth} />
      ) : (
        <FullNameChannelForm affiliateAuth={affiliateAuth} />
      )}
    </div>
  );
}
