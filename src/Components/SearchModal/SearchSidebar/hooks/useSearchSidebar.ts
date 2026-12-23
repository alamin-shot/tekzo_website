import { useState } from "react";

export function useSearchSidebar() {
  const [isQuickLinksOpen, setIsQuickLinksOpen] = useState(false);

  return { isQuickLinksOpen, setIsQuickLinksOpen };
}
