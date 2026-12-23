"use client";

import type { SidebarFunctionProps } from "@/types/props/layout";
import { createPortal } from "react-dom";
import { useSidebarFunction } from "@/Components/Navbar/NavFunction/SidebarFunction/hooks/useSidebarFunction";

const SidebarFunction = ({ children, categories, brands, companySetting }: SidebarFunctionProps) => {
  const { toggleSidebar, mounted, sidebarContent } = useSidebarFunction({ categories, brands, companySetting });

  return (
    <>
      <div onClick={toggleSidebar} className="cursor-pointer">
        {children}
      </div>
      {mounted && createPortal(sidebarContent, document.body)}
    </>
  );
};

export default SidebarFunction;
