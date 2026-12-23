import type { KeyboardEvent, ClipboardEvent } from "react";
import { STEPS } from "@/Components/Login/ResetPassword/resetPassword.data";
import { errMessage } from "@/lib/json";
import type { useForgotPasswordState } from "@/Components/Login/ResetPassword/hooks/useForgotPasswordState";
import type { useForgotPasswordSendCode } from "@/Components/Login/ResetPassword/hooks/useForgotPasswordSendCode";

type UseForgotPasswordVerifyParams = Pick<
  ReturnType<typeof useForgotPasswordSendCode>,
  | "safePost" | "startTimer"
> & {
  forgotPasswordState: ReturnType<typeof useForgotPasswordState>;
};

export function useForgotPasswordVerify({ forgotPasswordState, safePost, startTimer }: UseForgotPasswordVerifyParams) {
  const { otp, setOtp, setOtpError, otpRefs, setLoading, email, timerRef, setStep } = forgotPasswordState;

  /* ── OTP helpers ── */
  const handleOtpChange = (index: number, value: string) => {
    const digit = value.replace(/\D/g, "").slice(-1);
    const next = [...otp];
    next[index] = digit;
    setOtp(next);
    setOtpError("");
    if (digit && index < 5) otpRefs.current[index + 1]?.focus();
  };

  const handleOtpKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleOtpPaste = (e: ClipboardEvent<HTMLDivElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);
    const next = ["", "", "", "", "", ""];
    for (let i = 0; i < pasted.length; i++) next[i] = pasted[i];
    setOtp(next);
    otpRefs.current[Math.min(pasted.length, 5)]?.focus();
  };

  /* ── STEP 2: Verify OTP → POST { email, otp } ── */
  const handleVerify = async () => {
    if (otp.join("").length < 6) {
      setOtpError("Please enter all 6 digits.");
      return;
    }
    setOtpError("");
    setLoading(true);
    try {
      await safePost(`${process.env.NEXT_PUBLIC_API_URL}/auth/verify-otp`, {
        email,
        otp: otp.join(""),
      });
      clearInterval(timerRef.current ?? undefined);
      setStep(STEPS.PASSWORD);
    } catch (err) {
      setOtpError(errMessage(err) || "Invalid code. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setOtp(["", "", "", "", "", ""]);
    setOtpError("");
    setLoading(true);
    try {
      await safePost(
        `${process.env.NEXT_PUBLIC_API_URL}/auth/forgot-password`,
        { email },
      );
      startTimer();
      setTimeout(() => otpRefs.current[0]?.focus(), 100);
    } catch (err) {
      setOtpError(errMessage(err) || "Failed to resend. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return { handleOtpPaste, handleOtpChange, handleOtpKeyDown, handleVerify, handleResend };
}
