import type { TouchEvent } from "react";
import { rec } from "@/lib/json";
import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";
import Image from "next/image";
import { str } from "@/lib/render";
import { RxCross1 } from "react-icons/rx";
import SidebarItems from "@/Components/Navbar/NavFunction/SidebarItems";
import type { useSidebarFunctionEffects } from "@/Components/Navbar/NavFunction/SidebarFunction/hooks/useSidebarFunctionEffects";
import type { useSidebarFunctionState } from "@/Components/Navbar/NavFunction/SidebarFunction/hooks/useSidebarFunctionState";

type UseSidebarFunctionSidebarContentParams = Pick<
  ReturnType<typeof useSidebarFunctionState>,
  | "isSidebarOpen" | "renderContent" | "setIsSidebarOpen"
> & {
  sidebarFunctionEffects: ReturnType<typeof useSidebarFunctionEffects>;
  companySetting: unknown;
};

export function useSidebarFunctionSidebarContent({ sidebarFunctionEffects, companySetting, isSidebarOpen, renderContent, setIsSidebarOpen }: UseSidebarFunctionSidebarContentParams) {
  const { touchStartXRef, closeSidebar, handleTouchStart, activeCategories, activeBrands } = sidebarFunctionEffects;

  const handleTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null) return;

    const touchCurrentX = e.targetTouches[0].clientX;
    const distance = touchStartXRef.current - touchCurrentX;

    // If the user swipes from right to left by more than 50px
    if (distance > 50) {
      closeSidebar();
      // Reset the ref so it doesn't trigger multiple times per swipe
      touchStartXRef.current = null;
    }
  };

  const handleTouchEnd = () => {
    touchStartXRef.current = null;
  };

  const cs = rec(companySetting);

  const sidebarContent = (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 z-[9998] ${isSidebarOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`}
        onClick={closeSidebar}
      />

      {/* Sidebar Panel */}
      <div
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        className={` fixed top-0 left-0 h-screen w-screen bg-white z-[9999] transform transition-transform duration-500 ease-in-out ${isSidebarOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full"}`}
      >
        <div className="flex flex-col h-full">
          {/* Header with TEKZO Logo and Close Button */}
          <div className="p-4 sm:p-6 flex justify-between items-center border-b border-gray-100 bg-white">
            {/* TEKZO Logo */}
            <PreFetchLink href="/" onClick={closeSidebar} className="relative flex items-center w-28 sm:w-36">
              <Image
                src={str(cs?.company_logo) || "/nav-logo.png"}
                alt={str(cs?.company_name) || "TEKZO"}
                width={180}
                height={60}
                className="w-full h-auto object-contain"
                priority
              />
            </PreFetchLink>

            {/* Close Button */}
            <button
              onClick={closeSidebar}
              className="p-2.5 sm:p-3 bg-gray-100 rounded-full text-gray-800 hover:bg-gray-200 transition-colors cursor-pointer"
              aria-label="Close sidebar"
              title="Close sidebar"
            >
              <RxCross1 size={22} className="sm:w-6 sm:h-6" />
            </button>
          </div>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto px-4 scroll-smooth no-scrollbar">
            {renderContent && <SidebarItems setIsSidebarOpen={setIsSidebarOpen} categories={activeCategories} brands={activeBrands} />}
          </div>
        </div>
      </div>
    </>
  );

  return { sidebarContent };
}
