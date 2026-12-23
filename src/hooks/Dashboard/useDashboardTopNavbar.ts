import { usePathname, useRouter } from "next/navigation";
import { useDashboardTheme } from "@/context/DashboardThemeContext";
import { useState, useRef, useEffect, useMemo } from "react";
import { rec } from "@/lib/json";
import { ROUTE_TITLES } from "@/data/Dashboard/dashboardTopNavbar.data";
import { logoutCustomer } from "@/services/customer/session.service";

interface UseDashboardTopNavbarParams {
  user: unknown;
}

export function useDashboardTopNavbar({ user }: UseDashboardTopNavbarParams) {
  const pathname = usePathname();
  const router = useRouter();
  const { isLight, toggleTheme, showPoints, toggleShowPoints } = useDashboardTheme();

  const [profileUser, setProfileUser] = useState<unknown>(user);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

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

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      // Mouse targets are DOM nodes; `contains(null)` is false.
      const target = event.target instanceof Node ? event.target : null;
      if (dropdownRef.current && !dropdownRef.current.contains(target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const cleanPath = useMemo(() => {
    const raw = pathname?.split("?")[0]?.replace(/\/$/, "");
    return raw || "/dashboard";
  }, [pathname]);

  const currentTitle = ROUTE_TITLES[cleanPath] || "Dashboard";

  const totalPoints = rec(profileUser)?.total_points ?? null;
  const statusName = rec(rec(profileUser)?.elite)?.status_name || "Member";

  const handleLogout = async () => {
    if (loggingOut) return;
    setLoggingOut(true);
    try {
      await logoutCustomer();
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setDropdownOpen(false);
      router.push("/login");
    }
  };

  return {
    isLight, currentTitle, toggleShowPoints, showPoints, totalPoints, statusName,
    toggleTheme, dropdownRef, setDropdownOpen, dropdownOpen, profileUser, handleLogout,
    loggingOut,
  };
}
