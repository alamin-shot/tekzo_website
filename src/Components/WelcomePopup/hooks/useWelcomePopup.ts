import { useIsClient } from "@/hooks/useIsClient";
import { useState, useEffect } from "react";
import type { WelcomePopupState } from "@/types/ui";
import { fetchPopupQuietly } from "@/Components/WelcomePopup/welcomePopup.helpers";
import { rec } from "@/lib/json";

export function useWelcomePopup() {
  const LAST_PATHNAME_KEY = "lastPathname";

  const mounted = useIsClient();
  const [popup, setPopup] = useState<WelcomePopupState>({
    data: null,
    show: false,
    visible: false,
  });

  useEffect(() => {
    let isMounted = true;

    // Get current pathname
    const currentPathname = typeof window !== "undefined" ? window.location.pathname : "";

    // Get last pathname from sessionStorage
    const lastPathname = sessionStorage.getItem(LAST_PATHNAME_KEY);

    // Update the pathname for next check
    sessionStorage.setItem(LAST_PATHNAME_KEY, currentPathname);

    // Show popup if:
    // 1. Last pathname is null (first visit) OR
    // 2. Last pathname is different (page was reloaded while on same route, or navigated away and back)
    // 3. Don't show if it's just a route navigation within the same session
    const isPageReload = lastPathname === currentPathname;
    const isFirstVisit = lastPathname === null;

    if (!isFirstVisit && !isPageReload) {
      // Route change within the session, do not show popup
      return;
    }

    // Fetch popup details from backend API
    fetchPopupQuietly()
      .then((res) => {
        if (!isMounted) return;

        const data = rec(res)?.data;

        // If data is null or no valid image, the popup is off
        if (!data || !rec(data)?.image) {
          setPopup({ data: null, show: false, visible: false });
          return;
        }

        // Popup is active
        setPopup({ data, show: true, visible: false });
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            if (isMounted) {
              setPopup((prev) => ({ ...prev, visible: true }));
            }
          });
        });
      })
      .catch(() => {
        if (isMounted) {
          // If error occurs or request fails, keep popup off
          setPopup({ data: null, show: false, visible: false });
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const handleClose = () => {
    setPopup((prev) => ({ ...prev, visible: false }));
    setTimeout(() => setPopup((prev) => ({ ...prev, show: false })), 300);
  };

  const data = rec(popup.data);

  return { mounted, popup, data, handleClose };
}
