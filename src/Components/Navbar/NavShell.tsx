"use client";

import type { LayoutProps } from "@/types/props/layout";
import { useNavSlide } from "@/hooks/Navbar/NavShell/useNavSlide";

/** The <nav> itself. It moves TEKZO to the item of the current page. */
export default function NavShell({ children }: LayoutProps) {
  const { navRef, handleClick } = useNavSlide();

  return (
    <nav
      ref={navRef}
      onClick={handleClick}
      className="site-nav fixed bottom-3 inset-x-0 z-[3000] flex items-center h-[60px] px-10 lg:h-[50px] lg:px-3 xl:mb-1.5 lg:mx-25 2xl:mx-30"
    >
      {children}
    </nav>
  );
}
