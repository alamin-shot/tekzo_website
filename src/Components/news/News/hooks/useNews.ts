import { useState } from "react";
import { lengthOpt } from "@/lib/json";

interface UseNewsParams {
  newsData: unknown;
}

export function useNews({ newsData }: UseNewsParams) {
  const [selected, setSelected] = useState<unknown>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const listLength = lengthOpt(newsData); // `newsData?.length`
  const isLoading = !newsData || listLength === 0;

  return { listLength, setSelected, setSelectedIndex, isLoading, selected, selectedIndex };
}
