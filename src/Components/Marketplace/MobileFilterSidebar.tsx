"use client";

import type { MarketplaceMobileFilterProps } from "@/types/props/product";
import { useMobileFilterSidebar } from "@/Components/Marketplace/MobileFilterSidebar/hooks/useMobileFilterSidebar";
import FilterByBrandSection from "@/Components/Marketplace/MobileFilterSidebar/FilterByBrandSection";

export default function MobileFilterSidebar({ isOpen, onClose, brands }: MarketplaceMobileFilterProps) {
  const mobileFilterSidebar = useMobileFilterSidebar({ onClose, brands });

  return (
    <>
      {/* Mobile Overlay with smooth fade */}
      <div
        className={`
          fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-4000 lg:hidden
          transition-all duration-500 ease-out
          ${isOpen ? "opacity-100 visible" : "opacity-0 invisible"}
        `}
        onClick={onClose}
      />

      {/* Sidebar with smooth slide from right */}
      <aside
        className={`
          fixed top-0 right-0 h-full z-5000 bg-white shadow-2xl lg:hidden
          w-full max-h-screen flex flex-col
          transform transition-all duration-500 ease-out
          ${isOpen ? "translate-x-0 opacity-100 scale-100" : "translate-x-full opacity-0 scale-95"}
        `}
        style={{
          willChange: isOpen ? "transform, opacity" : "auto",
        }}
      >
        <FilterByBrandSection
          mobileFilterSidebar={mobileFilterSidebar}
          onClose={onClose}
        />

        {/* Hide Scrollbar */}
        <style jsx global>{`
          .scrollbar-hide {
            scrollbar-width: none;
            -ms-overflow-style: none;
          }
          .scrollbar-hide::-webkit-scrollbar {
            display: none;
          }
        `}</style>
      </aside>
    </>
  );
}
