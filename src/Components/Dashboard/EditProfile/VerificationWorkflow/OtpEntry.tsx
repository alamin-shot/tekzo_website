import type { useVerificationWorkflow } from "@/Components/Dashboard/EditProfile/VerificationWorkflow/hooks/useVerificationWorkflow";

interface OtpEntryProps {
  verificationWorkflow: ReturnType<typeof useVerificationWorkflow>;
  setStep: (step: number) => void;
}

export default function OtpEntry({ verificationWorkflow, setStep }: OtpEntryProps) {
  const {
    value, otp, otpRefs, handleOtpChange, handleOtpKeyDown, setOtp, setError, handleVerify,
    loading,
  } = verificationWorkflow;

  return (
    <div className="space-y-4 text-center">
      <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
        Code sent to <span className="text-slate-900 dark:text-white">{value}</span>
      </p>
      <div className="flex justify-center gap-2">
        {otp.map((digit, i) => (
          <input
            key={i}
            ref={(el) => {
              otpRefs.current[i] = el;
            }}
            type="text"
            maxLength={1}
            value={digit}
            onChange={(e) => handleOtpChange(i, e.target.value)}
            onKeyDown={(e) => handleOtpKeyDown(i, e)}
            className="w-10 h-12 text-center bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-white/15 rounded-xl font-bold outline-none focus:border-[#02a98e] focus:ring-2 focus:ring-[#02a98e]/20 text-sm text-slate-900 dark:text-white transition-all"
          />
        ))}
      </div>
      <div className="flex justify-center">
        <button
          onClick={() => {
            setStep(1);
            setOtp(["", "", "", "", "", ""]);
            setError("");
          }}
          className="text-[11px] text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 underline transition-colors cursor-pointer"
        >
          Resend Code
        </button>
      </div>
      <button
        onClick={handleVerify}
        disabled={loading}
        className="dash-btn dash-btn-primary w-full py-3 text-xs"
      >
        {loading ? "Verifying..." : "Verify & Update"}
      </button>
    </div>
  );
}
