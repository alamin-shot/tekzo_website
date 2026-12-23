import type { ProfileWorkflowProps } from "@/types/props/dashboard";
import { nodeOf } from "@/lib/render";
import { FiCheckCircle } from "react-icons/fi";
import { useEmailVerificationWorkflow } from "@/Components/Dashboard/Profile/EmailVerificationWorkflow/hooks/useEmailVerificationWorkflow";

export function EmailVerificationWorkflow({ user, step, setStep }: ProfileWorkflowProps) {
  const {
    email, setEmail, error, handleSendCode, loading, otp, handleOtpChange,
    handleOtpKeyDown, handleVerify,
  } = useEmailVerificationWorkflow({ user, setStep });

  return (
    <div className="space-y-4">
      {step === 1 ? (
        <div className="space-y-4">
          <input
            type="email"
            placeholder="Enter your new email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-white/15 rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-[#02a98e]/20 focus:border-[#02a98e] transition-all placeholder:text-slate-400 dark:placeholder:text-slate-500"
          />
          {nodeOf(error && (
            <p className="text-xs text-rose-500 font-medium">{nodeOf(error)}</p>
          ))}
          <button
            onClick={handleSendCode}
            disabled={loading || !email}
            className="dash-btn dash-btn-primary w-full py-3 text-xs"
          >
            {loading ? "Sending…" : "Send Verification Code"}
          </button>
        </div>
      ) : step === 2 ? (
        <div className="space-y-4 text-center">
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
            Enter the 6-digit code sent to{" "}
            <span className="font-bold text-slate-800 dark:text-slate-200">{email}</span>
          </p>
          <div className="flex justify-center gap-2">
            {otp.map((digit, i) => (
              <input
                key={i}
                id={`email-otp-${i}`}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleOtpChange(i, e.target.value)}
                onKeyDown={(e) => handleOtpKeyDown(i, e)}
                className="w-10 h-12 text-center bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-white/15 rounded-xl font-bold text-sm text-slate-900 dark:text-white focus:ring-2 focus:ring-[#02a98e]/20 focus:border-[#02a98e] outline-none transition-all"
              />
            ))}
          </div>
          {nodeOf(error && (
            <p className="text-xs text-rose-500 font-medium">{nodeOf(error)}</p>
          ))}
          <button
            onClick={handleVerify}
            disabled={loading || otp.join("").length < 6}
            className="dash-btn dash-btn-primary w-full py-3 text-xs"
          >
            {loading ? "Verifying…" : "Verify & Update"}
          </button>
        </div>
      ) : (
        <div className="flex flex-col items-center py-4 text-center animate-in zoom-in">
          <FiCheckCircle size={36} className="text-emerald-500 mb-2" />
          <p className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
            Email Updated Successfully!
          </p>
        </div>
      )}
    </div>
  );
}
