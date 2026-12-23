import { EyeOffIcon } from "@/Components/Login/ResetPassword/EyeOffIcon";
import { EyeIcon } from "@/Components/Login/ResetPassword/EyeIcon";
import type { useForgotPassword } from "@/Components/Login/ResetPassword/hooks/useForgotPassword";

interface ConfirmPasswordInputProps {
  forgotPassword: ReturnType<typeof useForgotPassword>;
}

export default function ConfirmPasswordInput({ forgotPassword }: ConfirmPasswordInputProps) {
  const {
    showPassConfirm, passwordConfirm, setPasswordConfirm, passwordError, setPasswordError,
    loading, handleResetPassword, setShowPassConfirm,
  } = forgotPassword;

  return (
    <div className="relative">
      <input
        id="confirm-pass"
        type={showPassConfirm ? "text" : "password"}
        placeholder="Repeat your password"
        value={passwordConfirm}
        onChange={(e) => {
          setPasswordConfirm(e.target.value);
          if (passwordError) setPasswordError("");
        }}
        onKeyDown={(e) =>
          e.key === "Enter" && !loading && handleResetPassword()
        }
        className={`w-full h-11 px-3 pr-10 text-sm rounded-xl border bg-slate-50 text-slate-900 outline-none transition-all
                  focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary
                  ${
                    passwordError
                      ? "border-red-400 bg-red-50 focus:ring-red-100 focus:border-red-400"
                      : "border-slate-200 hover:border-slate-300"
                  }`}
      />
      <button
        type="button"
        onClick={() => setShowPassConfirm((v) => !v)}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
        tabIndex={-1}
      >
        {showPassConfirm ? (
          <EyeOffIcon className="w-4 h-4" />
        ) : (
          <EyeIcon className="w-4 h-4" />
        )}
      </button>
    </div>
  );
}
