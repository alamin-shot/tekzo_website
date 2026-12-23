import { useCallback } from "react";
import type { RegisterRequest } from "@/types/props/affiliate";
import type { useAffiliateNavigation } from "@/hooks/context/affiliate/useAffiliateNavigation";
import type { useAffiliateToasts } from "@/hooks/context/affiliate/useAffiliateToasts";
import type { useAffiliateData } from "@/hooks/context/affiliate/useAffiliateData";

type UseAffiliateAuthActionsParams = Pick<ReturnType<typeof useAffiliateNavigation>, "setIsAuthenticated"> & Pick<ReturnType<typeof useAffiliateToasts>, "showToast"> & Pick<
  ReturnType<typeof useAffiliateData>,
  | "profile" | "setProfile"
>;

export function useAffiliateAuthActions({ setIsAuthenticated, showToast, profile, setProfile }: UseAffiliateAuthActionsParams) {
  // ─── Simulated auth (replace with the affiliate auth API) ──────────────────
  const login = useCallback(async () => {
    setIsAuthenticated(true);
    showToast(`Welcome back, ${profile.name}!`, "success", "Signed In");
    return true;
  }, [profile.name, setIsAuthenticated, showToast]);

  const register = useCallback(
    async (form: RegisterRequest) => {
      setIsAuthenticated(true);
      if (form.name) {
        setProfile((prev) => ({
          ...prev,
          name: form.name || prev.name,
          email: form.email || prev.email,
          phone: form.phone || prev.phone,
          socialChannel: form.channel || prev.socialChannel,
        }));
      }
      showToast("Affiliate partner account registered successfully!", "success", "Welcome to Tekzo!");
      return true;
    },
    [setIsAuthenticated, setProfile, showToast],
  );

  const logout = useCallback(() => {
    setIsAuthenticated(false);
    showToast("You have been signed out of the affiliate portal.", "info", "Signed Out");
  }, [setIsAuthenticated, showToast]);

  return { login, register, logout };
}
