import { useEffect } from "react";
import type { TimerHandle } from "@/types/props/checkout";
import clientFetchAPI from "@/utils/clientFetchAPI";
import { rec } from "@/lib/json";
import { getSettings } from "@/lib/api";
import type { useCheckoutState } from "@/Components/Checkout/hooks/useCheckoutState";

type UseCheckoutSettingsParams = Pick<
  ReturnType<typeof useCheckoutState>,
  | "otpCountdown" | "setOtpCountdown" | "setOtpRequired" | "setFetchedCompanySetting"
>;

export function useCheckoutSettings({ otpCountdown, setOtpCountdown, setOtpRequired, setFetchedCompanySetting }: UseCheckoutSettingsParams) {
  useEffect(() => {
    let timer: TimerHandle | undefined;
    if (otpCountdown > 0) {
      timer = setTimeout(() => setOtpCountdown((prev) => prev - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [otpCountdown, setOtpCountdown]);

  useEffect(() => {
    clientFetchAPI("/customer/guest-checkout-config", "GET")
      .then((res) => {
        if (rec(rec(res)?.data)?.otp_required === false) setOtpRequired(false);
      })
      .catch(() => {
        // Keep the OTP step if the setting cannot be read.
      });
  }, [setOtpRequired]);

  useEffect(() => {
    getSettings()
      .then((data) => {
        if (data) setFetchedCompanySetting(data);
      })
      .catch((err) => console.error("Error loading company settings:", err));
  }, [setFetchedCompanySetting]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    // Clean up stale keys from older sessions
    ["userGiftData", "checkoutGiftId", "checkoutGiftProductName", "checkoutGiftProductImage", "checkoutTekzoCareId", "checkoutTekzoCareAmount", "checkoutTekzoCarePlanName"].forEach((k) =>
      localStorage.removeItem(k),
    );
  }, []);
}
