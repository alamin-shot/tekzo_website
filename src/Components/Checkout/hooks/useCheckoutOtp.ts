import type { PhoneNormalizeResult } from "@/types/props/checkout";
import clientFetchAPI from "@/utils/clientFetchAPI";
import { errMessage } from "@/lib/json";
import type { useCheckoutState } from "@/Components/Checkout/hooks/useCheckoutState";

interface UseCheckoutOtpParams {
  checkoutState: ReturnType<typeof useCheckoutState>;
}

export function useCheckoutOtp({ checkoutState }: UseCheckoutOtpParams) {
  const {
    user, otpCountdown, form, setOtpError, setForm, setIsSendingOtp, setOtpSent,
    setOtpCountdown, otpInput, setOtpVerified,
  } = checkoutState;

  const normalizePhoneNumber = (rawPhone: string): PhoneNormalizeResult => {
    const digits = rawPhone.toString().replace(/\D/g, "");

    if (digits.length === 11) {
      return { normalized: digits };
    }

    if (digits.length === 13 && digits.startsWith("88")) {
      return { normalized: digits.slice(-11) };
    }

    if (digits.length > 13 && digits.startsWith("88")) {
      return {
        error: "Phone number cannot be longer than +88 plus 11 digits.",
      };
    }

    return {
      error: "Phone number must be 11 digits or +88 followed by 11 digits.",
    };
  };

  const handleSendOtp = async () => {
    if (user) return; // only for unauthorised users
    if (otpCountdown > 0) return;

    const { normalized, error } = normalizePhoneNumber(form.phone);
    if (error) {
      setOtpError(error);
      return;
    }

    const phone_number = normalized ?? "";

    setForm((prev) => ({ ...prev, phone: phone_number }));
    setOtpError("");
    setIsSendingOtp(true);

    try {
      await clientFetchAPI("/customer/gust-phone-verify-request", "POST", {
        phone_number,
      });
      setOtpSent(true);
      setOtpCountdown(60);
    } catch (error) {
      setOtpError(errMessage(error) || "Failed to send OTP.");
    } finally {
      setIsSendingOtp(false);
    }
  };

  const handleVerifyOtp = async () => {
    if (!otpInput.trim()) {
      setOtpError("Please enter the OTP code.");
      return;
    }

    const { normalized, error } = normalizePhoneNumber(form.phone);
    if (error) {
      setOtpError(error);
      return;
    }

    try {
      setOtpError("");
      await clientFetchAPI("/customer/gust-phone-verify", "POST", {
        phone_number: normalized,
        code: otpInput.trim(),
      });
      setOtpVerified(true);
      setOtpCountdown(0);
      setOtpError("");
    } catch (error) {
      setOtpError(errMessage(error) || "Failed to verify OTP.");
    }
  };

  return { handleSendOtp, handleVerifyOtp };
}
