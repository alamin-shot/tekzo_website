import { useState, useRef, useEffect } from "react";
import { filterList } from "@/lib/json";
import {
  nameOf,
  asNode,
} from "@/Components/PreownedDevice/FilterSidebar/filterSidebar.helpers";

interface UseDesktopFilterBarParams {
  storages: unknown;
  storageSearchTerm: string;
}

export function useDesktopFilterBar({ storages, storageSearchTerm }: UseDesktopFilterBarParams) {
  const [showConditionDropdown, setShowConditionDropdown] = useState(false);
  const [showStorageDropdown, setShowStorageDropdown] = useState(false);
  const conditionDropdownRef = useRef<HTMLDivElement>(null);
  const storageDropdownRef = useRef<HTMLDivElement>(null);

  // Filter storages based on search
  const filteredStorages = filterList(storages, (s) =>
    nameOf(s).toLowerCase().includes(storageSearchTerm.toLowerCase()),
  );

  // Sort storages: items without "/" sorted by GB value (lowest to highest), then items with "/"
  const sortedStorages = [...filteredStorages].sort((a, b) => {
    const aHasSlash = nameOf(a).includes("/");
    const bHasSlash = nameOf(b).includes("/");

    // If one has slash and other doesn't, item without slash comes first
    if (aHasSlash !== bHasSlash) {
      return aHasSlash ? 1 : -1;
    }

    // Both have slash or both don't have slash - sort by first GB value
    const aMatch = nameOf(a).match(/(\d+)\s*(GB|TB)/i);
    const bMatch = nameOf(b).match(/(\d+)\s*(GB|TB)/i);

    if (!aMatch || !bMatch) return 0;

    let aValue = parseInt(aMatch[1]);
    if (aMatch[2].toUpperCase() === "TB") {
      aValue = aValue * 1024;
    }

    let bValue = parseInt(bMatch[1]);
    if (bMatch[2].toUpperCase() === "TB") {
      bValue = bValue * 1024;
    }

    return aValue - bValue;
  });

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        conditionDropdownRef.current &&
        !conditionDropdownRef.current.contains(asNode(e.target))
      ) {
        setShowConditionDropdown(false);
      }
      if (
        storageDropdownRef.current &&
        !storageDropdownRef.current.contains(asNode(e.target))
      ) {
        setShowStorageDropdown(false);
      }
    };

    if (showConditionDropdown || showStorageDropdown) {
      document.addEventListener("mousedown", handleClickOutside);
      return () =>
        document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [showConditionDropdown, showStorageDropdown]);

  return {
    conditionDropdownRef, setShowConditionDropdown, showConditionDropdown,
    storageDropdownRef, setShowStorageDropdown, showStorageDropdown, filteredStorages,
    sortedStorages,
  };
}
