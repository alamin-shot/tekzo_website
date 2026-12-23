import { useState, useEffect } from "react";
import { requireString, rec } from "@/lib/json";

interface UseWhatsAppPopUpParams {
  companySetting: unknown;
}

export function useWhatsAppPopUp({ companySetting }: UseWhatsAppPopUpParams) {
  // (showPopup is set but not read — unchanged from the original.)
  const [, setShowPopup] = useState(false);
  // 2 second por popup-ta show hobe
  useEffect(() => {
    const timer = setTimeout(() => setShowPopup(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  // Clean the phone number: Remove +, -, spaces, and parentheses
  const rawNumber = requireString(rec(companySetting)?.primary_phone_number || "");
  const cleanPhoneNumber = rawNumber.replace(/\D/g, ""); // This removes everything except numbers

  const message = "Hello! I am interested in your products, can you help?";
  const whatsappUrl = `https://wa.me/${cleanPhoneNumber}?text=${encodeURIComponent(message)}`;

  return { whatsappUrl };
}
