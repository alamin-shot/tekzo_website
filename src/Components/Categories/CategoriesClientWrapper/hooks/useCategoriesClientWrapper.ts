import { useState, type ChangeEvent } from "react";
import { useSearchParams } from "next/navigation";

interface UseCategoriesClientWrapperParams {
  initialCategory: unknown;
}

export function useCategoriesClientWrapper({ initialCategory }: UseCategoriesClientWrapperParams) {
  const [searchQuery, setSearchQuery] = useState("");
  const searchParams = useSearchParams();

  // Get current category from URL (this updates when URL changes)
  const currentCategory = searchParams.get("category") || initialCategory || "";

  const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
  };

  return { currentCategory, searchQuery, handleSearch };
}
