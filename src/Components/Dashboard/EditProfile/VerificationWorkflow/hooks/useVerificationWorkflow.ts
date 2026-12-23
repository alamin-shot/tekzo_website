import { useState, useRef, type KeyboardEvent } from "react";
import clientFetchAPI from "@/utils/clientFetchAPI";
import { errMessage } from "@/lib/json";

interface UseVerificationWorkflowParams {
  type: string;
  setStep: (step: number) => void;
  onPhoneUpdate: ((phone: string) => void) | undefined;
}

export function useVerificationWorkflow({ type, setStep, onPhoneUpdate }: UseVerificationWorkflowParams) {
  const [value, setValue] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<unknown>("");
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleOtpChange = (index: number, val: string) => {
    if (!/^\d*$/.test(val)) return;
    const newOtp = [...otp];
    newOtp[index] = val;
    setOtp(newOtp);
    if (val && index < 5) otpRefs.current[index + 1]?.focus();
  };

  const handleOtpKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleSendCode = async () => {
    if (!value) {
      setError("This field is required");
      return;
    }
    setLoading(true);
    setError("");
    try {
      await clientFetchAPI(
        type === "email"
          ? "/customer/email-verify-request"
          : "/customer/phone-verify-request",
        "POST",
        type === "email" ? { email: value } : { phone_number: value },
      );
      setStep(2);
    } catch (err) {
      setError(errMessage(err) || "Failed to send code");
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async () => {
    const code = otp.join("");
    if (code.length < 6) {
      setError("Please enter the 6-digit code");
      return;
    }
    setLoading(true);
    setError("");
    try {
      await clientFetchAPI(
        type === "email" ? "/customer/email-verify" : "/customer/phone-verify",
        "POST",
        type === "email"
          ? { email: value, code }
          : { phone_number: value, code },
      );
      setStep(3);
      if (type === "tel" && onPhoneUpdate) {
        onPhoneUpdate(value);
      }
    } catch (err) {
      setError(errMessage(err) || "Invalid code");
    } finally {
      setLoading(false);
    }
  };

  return {
    error, value, setValue, handleSendCode, loading, otp, otpRefs, handleOtpChange,
    handleOtpKeyDown, setOtp, setError, handleVerify,
  };
}
