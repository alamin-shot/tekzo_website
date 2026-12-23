import { usePathname, useRouter } from "next/navigation";
import { useDashboardTheme } from "@/context/DashboardThemeContext";
import { useState, useEffect } from "react";
import { rec } from "@/lib/json";
import { logoutCustomer } from "@/services/customer/session.service";

interface UseDashboardMobileDrawerParams {
  user: unknown;
  isOpen: boolean;
  onClose: () => void;
}

export function useDashboardMobileDrawer({ user, isOpen, onClose }: UseDashboardMobileDrawerParams) {
  const pathname = usePathname();
  const router = useRouter();
  const { isLight } = useDashboardTheme();
  const [profileUser, setProfileUser] = useState<unknown>(user);
  const pu = rec(profileUser);
  const [loggingOut, setLoggingOut] = useState(false);

  // Follow a new `user` prop (adjusting state during render, not in an effect);
  // local profile updates still win until the prop itself changes.
  const [syncedUser, setSyncedUser] = useState<unknown>(user);
  if (user !== syncedUser) {
    setSyncedUser(user);
    setProfileUser(user);
  }

  useEffect(() => {
    // `{ ...prev, ...event.detail }` — Object.assign({}, x) copies what spread copies.
    const handleProfileUpdate = (event: Event) => {
      const detail = event instanceof CustomEvent ? event.detail : rec(event)?.detail;
      if (detail) {
        setProfileUser((prev: unknown) => ({ ...Object.assign({}, prev), ...Object.assign({}, detail) }));
      }
    };
    window.addEventListener("userProfileUpdated", handleProfileUpdate);
    return () => {
      window.removeEventListener("userProfileUpdated", handleProfileUpdate);
    };
  }, []);

  // Bulletproof mobile background scroll lock
  useEffect(() => {
    if (isOpen) {
      document.documentElement.style.setProperty("overflow", "hidden", "important");
      document.body.style.setProperty("overflow", "hidden", "important");
      document.body.style.setProperty("touch-action", "none", "important");

      return () => {
        document.documentElement.style.removeProperty("overflow");
        document.body.style.removeProperty("overflow");
        document.body.style.removeProperty("touch-action");
      };
    }
  }, [isOpen]);

  const cleanPath = pathname?.split("?")[0]?.replace(/\/$/, "") || "/dashboard";

  const handleLogout = async () => {
    if (loggingOut) return;
    setLoggingOut(true);
    try {
      await logoutCustomer();
    } catch (err) {
      console.error("Logout failed:", err);
    } finally {
      if (onClose) onClose();
      router.push("/login");
    }
  };

  return { isLight, cleanPath, pu, handleLogout, loggingOut };
}
