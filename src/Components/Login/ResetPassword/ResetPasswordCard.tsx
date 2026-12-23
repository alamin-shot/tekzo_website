import { STEPS } from "@/Components/Login/ResetPassword/resetPassword.data";
import EmailStep from "@/Components/Login/ResetPassword/EmailStep";
import OtpStep from "@/Components/Login/ResetPassword/OtpStep";
import PasswordStep from "@/Components/Login/ResetPassword/PasswordStep";
import { CheckIcon } from "@/Components/Login/ResetPassword/CheckIcon";
import type { useForgotPassword } from "@/Components/Login/ResetPassword/hooks/useForgotPassword";

interface ResetPasswordCardProps {
  forgotPassword: ReturnType<typeof useForgotPassword>;
}

export default function ResetPasswordCard({ forgotPassword }: ResetPasswordCardProps) {
  const { totalSteps, step, emailError, otpError, passwordError } = forgotPassword;

  return (
    <div className="flex items-start pt-15  justify-center ">
      <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-sm px-8 py-10">
        {/* Step dots */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {Array.from({ length: totalSteps }, (_, i) => i + 1).map((s) => (
            <div
              key={s}
              className={`h-2 rounded-full transition-all duration-300 ${
                  step === s
                    ? "bg-primary w-5"
                    : step > s
                      ? "bg-green-500 w-2"
                      : "bg-slate-200 w-2"
                }`}
            />
          ))}
        </div>

        {/* ── STEP 1: Email ── */}
        {step === STEPS.EMAIL && (
          <EmailStep forgotPassword={forgotPassword} emailError={emailError} />
        )}

        {/* ── STEP 2: OTP ── */}
        {step === STEPS.OTP && (
          <OtpStep forgotPassword={forgotPassword} otpError={otpError} />
        )}

        {/* ── STEP 3: New Password ── */}
        {step === STEPS.PASSWORD && (
          <PasswordStep forgotPassword={forgotPassword} passwordError={passwordError} />
        )}

        {/* ── STEP 4: Success ── */}
        {step === STEPS.SUCCESS && (
          <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-5">
              <CheckIcon className="w-5 h-5 text-green-600" />
            </div>
            <h1 className="text-xl font-semibold text-center text-slate-900 mb-1.5">
              Password reset!
            </h1>
            <p className="text-sm text-slate-500 text-center leading-relaxed mb-7">
              Your password has been successfully updated. You can now sign in
              with your new password.
            </p>

            <a
              href="/login"
              className="w-full h-11 rounded-xl bg-primary text-white text-sm font-semibold
              hover:bg-primary/90 active:scale-[0.99] transition-all cursor-pointer flex items-center justify-center"
            >
              Back to sign in
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
