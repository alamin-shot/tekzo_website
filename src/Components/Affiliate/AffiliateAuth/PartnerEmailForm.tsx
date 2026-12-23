import { Loader2, Zap } from "lucide-react";
import type { useAffiliateAuth } from "@/Components/Affiliate/AffiliateAuth/hooks/useAffiliateAuth";

interface PartnerEmailFormProps {
  affiliateAuth: ReturnType<typeof useAffiliateAuth>;
}

export default function PartnerEmailForm({ affiliateAuth }: PartnerEmailFormProps) {
  const {
    handleLoginSubmit, isLight, loginEmail, setLoginEmail, setShowPassword, showPassword,
    loginPassword, setLoginPassword, rememberMe, setRememberMe, loading, handleDemoLogin,
  } = affiliateAuth;

  return (
    <form onSubmit={handleLoginSubmit} className="space-y-4">
      <div>
        <label className={`block text-xs font-semibold mb-1.5 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>Partner Email</label>
        <input
          type="email"
          required
          value={loginEmail}
          onChange={(e) => setLoginEmail(e.target.value)}
          placeholder="your.name@tekzo.com.bd"
          className={`w-full px-4 py-2.5 rounded-xl text-xs focus:outline-none transition border ${
                    isLight
                      ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                      : "bg-dash-surface border-dash-border text-dash-text-primary focus:border-dash-border-focus"
                  }`}
        />
      </div>

      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label className={`text-xs font-semibold ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>Password</label>
          <button type="button" onClick={() => setShowPassword((p) => !p)} className={`text-[11px] hover:underline cursor-pointer ${isLight ? "text-sky-600 font-semibold" : "text-sky-400"}`}>
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>
        <input
          type={showPassword ? "text" : "password"}
          required
          value={loginPassword}
          onChange={(e) => setLoginPassword(e.target.value)}
          placeholder="••••••••••••"
          className={`w-full px-4 py-2.5 rounded-xl text-xs focus:outline-none transition border ${
                    isLight
                      ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                      : "bg-dash-surface border-dash-border text-dash-text-primary focus:border-dash-border-focus"
                  }`}
        />
      </div>

      <div className="flex items-center justify-between text-xs pt-1">
        <label className={`flex items-center gap-2 cursor-pointer ${isLight ? "text-slate-600" : "text-dash-text-muted"}`}>
          <input
            type="checkbox"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
            className={`rounded ${isLight ? "border-slate-300 text-sky-600 focus:ring-sky-500" : "border-dash-border"}`}
          />
          <span>Remember me</span>
        </label>
        <span className={`text-[11px] ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>Reset via Support</span>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 text-white font-bold text-xs shadow-lg transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
      >
        {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Access Partner Dashboard"}
      </button>

      <button
        type="button"
        onClick={handleDemoLogin}
        className={`w-full py-2.5 rounded-xl border text-xs font-semibold transition cursor-pointer flex items-center justify-center gap-2 ${
                  isLight
                    ? "bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-700 hover:text-slate-900"
                    : "bg-dash-surface border-dash-border hover:border-dash-border-focus text-dash-text-secondary hover:text-dash-text-primary"
                }`}
      >
        <Zap className="w-3.5 h-3.5 text-amber-500" />
        <span>One-Click Demo Partner Sign In</span>
      </button>
    </form>
  );
}
