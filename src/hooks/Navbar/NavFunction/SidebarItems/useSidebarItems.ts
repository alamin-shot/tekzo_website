import { useState } from "react";
import type { NavMenuTitle } from "@/types/nav";

export function useSidebarItems() {
  const [openedItem, setOpenedItem] = useState<NavMenuTitle | null>(null);

  const handleToggle = (title: NavMenuTitle) => {
    setOpenedItem(openedItem === title ? null : title);
  };

  return { handleToggle, openedItem };
}
