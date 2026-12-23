import { useState } from "react";

export function useDashboardLayoutClient() {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  return { setMobileDrawerOpen, mobileDrawerOpen };
}
