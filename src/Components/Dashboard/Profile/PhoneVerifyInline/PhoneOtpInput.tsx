import type { usePhoneVerifyInline } from "@/Components/Dashboard/Profile/PhoneVerifyInline/hooks/usePhoneVerifyInline";

type PhoneOtpInputProps = Pick<
  ReturnType<typeof usePhoneVerifyInline>,
  | "code" | "setCode" | "loading"
> & {
  verify: () => Promise<void>;
  requestCode: () => Promise<void>;
};

export default function PhoneOtpInput({ code, setCode, verify, loading, requestCode }: PhoneOtpInputProps) {
  return (
    <div className="flex items-center gap-2">
      <input
        type="text"
        inputMode="numeric"
        autoComplete="one-time-code"
        value={code}
        onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
        placeholder="OTP"
        className="w-20 bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-white/15 rounded-lg px-2 py-1 text-xs font-bold text-center text-slate-900 dark:text-white outline-none focus:border-[#02a98e]"
      />
      <button
        type="button"
        onClick={verify}
        disabled={loading}
        className="dash-btn dash-btn-primary text-[11px] px-2.5 py-1"
      >
        {loading ? "…" : "Confirm"}
      </button>
      <button type="button" onClick={requestCode} disabled={loading} className="text-[10px] text-slate-400 underline cursor-pointer">
        Resend
      </button>
    </div>
  );
}
