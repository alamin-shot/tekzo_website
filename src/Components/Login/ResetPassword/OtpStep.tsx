import { MailIcon } from "@/Components/Login/ResetPassword/MailIcon";
import OtpInputs from "@/Components/Login/ResetPassword/OtpInputs";
import { nodeOf } from "@/lib/render";
import { Spinner } from "@/Components/Login/ResetPassword/Spinner";
import { STEPS } from "@/Components/Login/ResetPassword/resetPassword.data";
import type { useForgotPassword } from "@/Components/Login/ResetPassword/hooks/useForgotPassword";

interface OtpStepProps {
  forgotPassword: ReturnType<typeof useForgotPassword>;
  otpError: unknown;
}

export default function OtpStep({ forgotPassword, otpError }: OtpStepProps) {
  const {
    email, handleVerify, isOtpFull, loading, timerActive, timer, resendVisible,
    handleResend, setStep, setOtp, setOtpError, timerRef,
  } = forgotPassword;

  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5">
        <MailIcon className="w-5 h-5 text-primary" />
      </div>
      <h1 className="text-xl font-semibold text-center text-slate-900 mb-1.5">
        Check your email
      </h1>
      <p className="text-sm text-slate-500 text-center leading-relaxed mb-7">
        We sent a 6-digit code to{" "}
        <span className="font-semibold text-slate-700">{email}</span>.
        Enter it below.
      </p>

      <label className="block text-xs font-medium text-slate-600 mb-3 text-center">
        Verification code
      </label>
      <OtpInputs forgotPassword={forgotPassword} />
      <div className="min-h-[18px] mt-2 text-center">
        {nodeOf(otpError && <p className="text-xs text-red-500">{nodeOf(otpError)}</p>)}
      </div>

      <button
        onClick={handleVerify}
        disabled={!isOtpFull || loading}
        className={`w-full h-11 mt-3 rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2
                ${
                  isOtpFull && !loading
                    ? "bg-primary text-white hover:bg-primary/90 active:scale-[0.99] cursor-pointer"
                    : "bg-primary/30 text-white cursor-not-allowed"
                }`}
      >
        {loading && <Spinner />}
        {loading ? "Verifying..." : "Verify code"}
      </button>

      {timerActive && (
        <p className="text-xs text-slate-400 text-center mt-4">
          Resend code in{" "}
          <span className="font-semibold text-slate-600 tabular-nums">
            {timer}s
          </span>
        </p>
      )}
      {resendVisible && (
        <div className="text-center mt-3">
          <button
            onClick={handleResend}
            disabled={loading}
            className="text-xs text-primary hover:underline underline-offset-2 cursor-pointer disabled:opacity-50 flex items-center gap-1 mx-auto"
          >
            {loading && <Spinner size="sm" />}
            Resend code →
          </button>
        </div>
      )}

      <div className="text-center mt-3">
        <button
          onClick={() => {
            setStep(STEPS.EMAIL);
            setOtp(["", "", "", "", "", ""]);
            setOtpError("");
            clearInterval(timerRef.current ?? undefined);
          }}
          className="text-xs text-slate-400 hover:text-primary transition-colors cursor-pointer"
        >
          ← Change email
        </button>
      </div>
    </div>
  );
}
