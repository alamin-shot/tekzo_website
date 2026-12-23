import { useState, type KeyboardEvent } from "react";
import { requestPhoneVerification, verifyPhone } from "@/services/customer/profile.service";
import { rec, errMessage } from "@/lib/json";

interface UsePhoneVerificationWorkflowParams {
  user: unknown;
  setStep: (step: number) => void;
}

export function usePhoneVerificationWorkflow({ user, setStep }: UsePhoneVerificationWorkflowParams) {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<unknown>("");

  const handleSendCode = async () => {
    if (!phone) return;
    setLoading(true);
    setError("");
    try {
      await requestPhoneVerification({
        name: rec(user)?.name,
        phone_number: phone,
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
      await verifyPhone({
        name: rec(user)?.name,
        phone_number: phone,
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
      document.getElementById(`phone-otp-${index + 1}`)?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      document.getElementById(`phone-otp-${index - 1}`)?.focus();
    }
  };

  return {
    phone, setPhone, error, handleSendCode, loading, otp, handleOtpChange,
    handleOtpKeyDown, handleVerify,
  };
}
