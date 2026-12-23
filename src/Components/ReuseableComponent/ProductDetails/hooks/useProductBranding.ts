import { useState, useEffect } from "react";
import { lengthOpt, rec, lengthStrict } from "@/lib/json";
import fetchPublicAPI from "@/utils/fetchPublicAPI";
import { DEFAULT_POLICIES } from "@/Components/ReuseableComponent/ProductDetails/productDetails.data";

interface UseProductBrandingParams {
  companySetting: unknown;
  policies: unknown;
}

export function useProductBranding({ companySetting, policies }: UseProductBrandingParams) {
  const [internalSetting, setInternalSetting] = useState<unknown>(companySetting || null);
  const [internalPolicies, setInternalPolicies] = useState<unknown>(lengthOpt(policies) ? policies : null);

  useEffect(() => {
    if (!companySetting && !internalSetting) {
      fetchPublicAPI("/settings")
        .then((res) => {
          if (rec(res)?.data) setInternalSetting(rec(res)?.data);
        })
        .catch(() => {});
    }
  }, [companySetting, internalSetting]);

  useEffect(() => {
    if ((!policies || !lengthStrict(policies)) && !internalPolicies) {
      fetchPublicAPI("/policies")
        .then((res) => {
          if (rec(res)?.data) setInternalPolicies(rec(res)?.data);
        })
        .catch(() => {});
    }
  }, [policies, internalPolicies]);

  const activeCompanySetting = companySetting || internalSetting;
  const activePolicies = lengthOpt(policies) ? policies : lengthOpt(internalPolicies) ? internalPolicies : DEFAULT_POLICIES;

  return { activeCompanySetting, activePolicies };
}
