import { STEPS } from "@/Components/Login/ResetPassword/resetPassword.data";
import { errMessage } from "@/lib/json";
import type { useForgotPasswordState } from "@/Components/Login/ResetPassword/hooks/useForgotPasswordState";
import type { useForgotPasswordSendCode } from "@/Components/Login/ResetPassword/hooks/useForgotPasswordSendCode";

type UseForgotPasswordResetPasswordParams = Pick<ReturnType<typeof useForgotPasswordSendCode>, "safePost"> & {
  forgotPasswordState: ReturnType<typeof useForgotPasswordState>;
};

export function useForgotPasswordResetPassword({ forgotPasswordState, safePost }: UseForgotPasswordResetPasswordParams) {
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
      await safePost(
        `${process.env.NEXT_PUBLIC_API_URL}/auth/confirm-password`,
        {
          email,
          otp: otp.join(""),
          password,
          password_confirmation: passwordConfirm,
        },
      );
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
