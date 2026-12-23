import { useState } from "react";

export function useNewsHomePage() {
  const [selected, setSelected] = useState<unknown>(null);

  return { setSelected, selected };
}
