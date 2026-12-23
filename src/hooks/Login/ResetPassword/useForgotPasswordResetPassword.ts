import { STEPS } from "@/data/Login/ResetPassword/resetPassword.data";
import { errMessage } from "@/lib/json";
import type { useForgotPasswordState } from "@/hooks/Login/ResetPassword/useForgotPasswordState";
import { saveNewPassword } from "@/services/auth/passwordReset.service";

interface UseForgotPasswordResetPasswordParams {
  forgotPasswordState: ReturnType<typeof useForgotPasswordState>;
}

export function useForgotPasswordResetPassword({ forgotPasswordState }: UseForgotPasswordResetPasswordParams) {
  const { setPasswordError, password, passwordConfirm, setLoading, email, otp, setStep } = forgotPasswordState;

  /* ── STEP 3: Save new password → POST { email, otp, password, password_confirmation } ── */
  const handleResetPassword = async () => {
    setPasswordError("");
    if (!password) {
      setPasswordError("Please enter a new password.");
      return;
    }
    if (password.length < 8) {
      setPasswordError("Password must be at least 8 characters.");
      return;
    }
    if (password !== passwordConfirm) {
      setPasswordError("Passwords do not match.");
      return;
    }
    setLoading(true);
    try {
      await saveNewPassword({
        email,
        otp: otp.join(""),
        password,
        password_confirmation: passwordConfirm,
      });
      setStep(STEPS.SUCCESS);
    } catch (err) {
      setPasswordError(
        errMessage(err) || "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  const isOtpFull = otp.every((d) => d !== "");
  const totalSteps = 4;

  return { totalSteps, isOtpFull, handleResetPassword };
}
