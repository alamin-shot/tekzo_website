import { useState, useEffect } from "react";
import { getSettings } from "@/services/api";
import { rec, requireString } from "@/lib/json";

interface UseOrderReassuranceParams {
  propSupportPhone: unknown;
}

export function useOrderReassurance({ propSupportPhone }: UseOrderReassuranceParams) {
  const [companySetting, setCompanySetting] = useState<unknown>(null);

  useEffect(() => {
    if (!propSupportPhone && !companySetting) {
      getSettings()
        .then((data) => {
          if (data) setCompanySetting(data);
        })
        .catch((err) => console.error("Error loading company settings:", err));
    }
  }, [propSupportPhone, companySetting]);

  const phone =
    propSupportPhone ||
    rec(companySetting)?.primary_phone_number ||
    rec(companySetting)?.phone ||
    rec(companySetting)?.secondary_phone_number ||
    "+8801897-715222";

  const cleanPhone = phone ? requireString(phone).replace(/[^0-9+]/g, "") : "";

  return { phone, cleanPhone };
}
