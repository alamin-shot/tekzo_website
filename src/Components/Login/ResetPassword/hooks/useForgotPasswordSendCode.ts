import { useCallback, useEffect } from "react";
import { rec, errMessage } from "@/lib/json";
import { STEPS } from "@/Components/Login/ResetPassword/resetPassword.data";
import type { useForgotPasswordState } from "@/Components/Login/ResetPassword/hooks/useForgotPasswordState";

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

  /* ── Safe fetch helper ── */
  const safePost = async (url: string, body: unknown): Promise<unknown> => {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(body),
    });
    const text = await res.text();
    let data: unknown = {};
    try {
      data = JSON.parse(text);
    } catch {
      /* server returned HTML/non-JSON */
    }
    if (!res.ok)
      throw new Error(
        String(rec(data)?.message || `Request failed (${res.status}). Please try again.`),
      );
    return data;
  };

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
      await safePost(
        `${process.env.NEXT_PUBLIC_API_URL}/auth/forgot-password`,
        { email },
      );
      setStep(STEPS.OTP);
      startTimer();
      setTimeout(() => otpRefs.current[0]?.focus(), 100);
    } catch (err) {
      setEmailError(errMessage(err) || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return { safePost, startTimer, handleSendCode };
}
