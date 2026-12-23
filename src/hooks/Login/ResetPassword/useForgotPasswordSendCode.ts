import { useCallback, useEffect } from "react";
import { errMessage } from "@/lib/json";
import { STEPS } from "@/data/Login/ResetPassword/resetPassword.data";
import type { useForgotPasswordState } from "@/hooks/Login/ResetPassword/useForgotPasswordState";
import { sendResetCode } from "@/services/auth/passwordReset.service";

interface UseForgotPasswordSendCodeParams {
  forgotPasswordState: ReturnType<typeof useForgotPasswordState>;
}

export function useForgotPasswordSendCode({ forgotPasswordState }: UseForgotPasswordSendCodeParams) {
  const {
    setTimer, setTimerActive, setResendVisible, timerRef, email, setEmailError, setLoading,
    setStep, otpRefs,
  } = forgotPasswordState;

  const startTimer = useCallback(() => {
    setTimer(60);
    setTimerActive(true);
    setResendVisible(false);
    clearInterval(timerRef.current ?? undefined);
    timerRef.current = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current ?? undefined);
          setTimerActive(false);
          setResendVisible(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }, [setResendVisible, setTimer, setTimerActive, timerRef]);

  useEffect(() => () => clearInterval(timerRef.current ?? undefined), [timerRef]);

  const validateEmail = (val: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);

  /* ── STEP 1: Send OTP ── */
  const handleSendCode = async () => {
    if (!email.trim()) {
      setEmailError("Please enter your email address.");
      return;
    }
    if (!validateEmail(email)) {
      setEmailError("Please enter a valid email address.");
      return;
    }
    setEmailError("");
    setLoading(true);
    try {
      await sendResetCode({ email });
      setStep(STEPS.OTP);
      startTimer();
      setTimeout(() => otpRefs.current[0]?.focus(), 100);
    } catch (err) {
      setEmailError(errMessage(err) || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return { startTimer, handleSendCode };
}
