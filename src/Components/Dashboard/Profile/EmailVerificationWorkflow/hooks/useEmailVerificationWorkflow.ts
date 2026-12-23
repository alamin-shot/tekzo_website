import { useState, type KeyboardEvent } from "react";
import clientFetchAPI from "@/utils/clientFetchAPI";
import { rec, errMessage } from "@/lib/json";

interface UseEmailVerificationWorkflowParams {
  user: unknown;
  setStep: (step: number) => void;
}

export function useEmailVerificationWorkflow({ user, setStep }: UseEmailVerificationWorkflowParams) {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<unknown>("");

  const handleSendCode = async () => {
    if (!email) return;
    setLoading(true);
    setError("");
    try {
      await clientFetchAPI("/customer/email-verify-request", "POST", {
        name: rec(user)?.name,
        email,
      });
      setStep(2);
    } catch (err) {
      setError(errMessage(err) || "Failed to send verification code");
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async () => {
    const code = otp.join("");
    if (code.length < 6) return;
    setLoading(true);
    setError("");
    try {
      await clientFetchAPI("/customer/email-verify", "POST", {
        name: rec(user)?.name,
        email,
        code,
      });
      setStep(3);
    } catch (err) {
      setError(errMessage(err) || "Verification failed");
    } finally {
      setLoading(false);
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);
    if (value && index < 5) {
      document.getElementById(`email-otp-${index + 1}`)?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      document.getElementById(`email-otp-${index - 1}`)?.focus();
    }
  };

  return {
    email, setEmail, error, handleSendCode, loading, otp, handleOtpChange,
    handleOtpKeyDown, handleVerify,
  };
}
