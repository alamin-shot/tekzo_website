import { useState } from "react";

export function useMobileFilterButton() {
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  return { setIsMobileFilterOpen, isMobileFilterOpen };
}
