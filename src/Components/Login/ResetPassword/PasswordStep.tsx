import { KeyIcon } from "@/Components/Login/ResetPassword/KeyIcon";
import NewPasswordInput from "@/Components/Login/ResetPassword/NewPasswordInput";
import ConfirmPasswordInput from "@/Components/Login/ResetPassword/ConfirmPasswordInput";
import { nodeOf } from "@/lib/render";
import PasswordStrengthHint from "@/Components/Login/ResetPassword/PasswordStrengthHint";
import { Spinner } from "@/Components/Login/ResetPassword/Spinner";
import { STEPS } from "@/Components/Login/ResetPassword/resetPassword.data";
import type { useForgotPassword } from "@/Components/Login/ResetPassword/hooks/useForgotPassword";

interface PasswordStepProps {
  forgotPassword: ReturnType<typeof useForgotPassword>;
  passwordError: unknown;
}

export default function PasswordStep({ forgotPassword, passwordError }: PasswordStepProps) {
  const {
    password, handleResetPassword, loading, setStep, setPasswordError,
  } = forgotPassword;

  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5">
        <KeyIcon className="w-5 h-5 text-primary" />
      </div>
      <h1 className="text-xl font-semibold text-center text-slate-900 mb-1.5">
        Set new password
      </h1>
      <p className="text-sm text-slate-500 text-center leading-relaxed mb-7">
        Choose a new password for your account. It must be at least 8
        characters.
      </p>

      {/* New password */}
      <label
        className="block text-xs font-medium text-slate-600 mb-1.5"
        htmlFor="new-pass"
      >
        New password
      </label>
      <NewPasswordInput forgotPassword={forgotPassword} />

      {/* Confirm password */}
      <label
        className="block text-xs font-medium text-slate-600 mb-1.5 mt-4"
        htmlFor="confirm-pass"
      >
        Confirm password
      </label>
      <ConfirmPasswordInput forgotPassword={forgotPassword} />

      <div className="min-h-[18px] mt-1.5">
        {nodeOf(passwordError && (
          <p className="text-xs text-red-500">{nodeOf(passwordError)}</p>
        ))}
      </div>

      {/* Password strength hint */}
      {password.length > 0 && (
        <PasswordStrengthHint password={password} />
      )}

      <button
        onClick={handleResetPassword}
        disabled={loading}
        className="w-full h-11 mt-3 rounded-xl bg-primary text-white text-sm font-semibold
        hover:bg-primary/90 active:scale-[0.99] transition-all cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {loading && <Spinner />}
        {loading ? "Resetting..." : "Reset password"}
      </button>

      <div className="text-center mt-4">
        <button
          onClick={() => {
            setStep(STEPS.OTP);
            setPasswordError("");
          }}
          className="text-xs text-slate-400 hover:text-primary transition-colors cursor-pointer"
        >
          ← Back
        </button>
      </div>
    </div>
  );
}
