import { useEffect, useRef, type TouchEvent } from "react";
import { lengthOpt } from "@/Components/Navbar/NavFunction/SidebarFunction/sidebarFunction.helpers";
import fetchPublicAPI from "@/utils/fetchPublicAPI";
import { rec } from "@/lib/json";
import { lockScroll, unlockScroll } from "@/utils/scrollLock";
import type { useSidebarFunctionState } from "@/Components/Navbar/NavFunction/SidebarFunction/hooks/useSidebarFunctionState";

interface UseSidebarFunctionEffectsParams {
  sidebarFunctionState: ReturnType<typeof useSidebarFunctionState>;
  categories: unknown;
  brands: unknown;
}

export function useSidebarFunctionEffects({ sidebarFunctionState, categories, brands }: UseSidebarFunctionEffectsParams) {
  const {
    isSidebarOpen, fetchedCategoriesLength, setFetchedCategories, fetchedBrandsLength,
    setFetchedBrands, fetchedCategories, fetchedBrands, renderContent, setRenderContent,
    setIsSidebarOpen,
  } = sidebarFunctionState;

  useEffect(() => {
    if (!isSidebarOpen) return;
    if ((!categories || !lengthOpt(categories)) && !fetchedCategoriesLength) {
      fetchPublicAPI("/categories")
        .then((res) => {
          const data = rec(res)?.data;
          if (data) setFetchedCategories(data);
        })
        .catch(() => {});
    }
    if ((!brands || !lengthOpt(brands)) && !fetchedBrandsLength) {
      fetchPublicAPI("/brands")
        .then((res) => {
          const data = rec(res)?.data;
          if (data) setFetchedBrands(data);
        })
        .catch(() => {});
    }
  }, [isSidebarOpen, categories, brands, fetchedCategoriesLength, fetchedBrandsLength, setFetchedCategories, setFetchedBrands]);

  const activeCategories = lengthOpt(categories) ? categories : fetchedCategories;
  const activeBrands = lengthOpt(brands) ? brands : fetchedBrands;

  // Ref to store the starting X position of a touch
  const touchStartXRef = useRef<number | null>(null);

  // Render the items as soon as the sidebar opens (during render, not in an
  // effect); keep them for the 500ms close animation, then drop them.
  if (isSidebarOpen && !renderContent) {
    setRenderContent(true);
  }

  useEffect(() => {
    if (isSidebarOpen) return;
    const timer = setTimeout(() => setRenderContent(false), 500);
    return () => clearTimeout(timer);
  }, [isSidebarOpen, setRenderContent]);

  // Tied to the open state rather than the open/close handlers: tapping a link
  // inside the sidebar navigates away and unmounts this component without
  // either handler running, so an imperative unlockScroll() there gets skipped
  // and html/body keep `overflow: hidden` — leaving the next page completely
  // unscrollable. An effect cleanup always runs, including on unmount.
  useEffect(() => {
    if (!isSidebarOpen) return;
    lockScroll();
    return () => unlockScroll();
  }, [isSidebarOpen]);

  const toggleSidebar = () => {
    setIsSidebarOpen((open) => !open);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  // --- SWIPE LOGIC ---
  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    // Record where the touch started
    touchStartXRef.current = e.targetTouches[0].clientX;
  };

  return {
    touchStartXRef, closeSidebar, handleTouchStart, activeCategories, activeBrands,
    toggleSidebar,
  };
}
