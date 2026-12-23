import { useState } from "react";

export function useNewsSlider() {
  const [isLoaded, setIsLoaded] = useState(false);

  return { isLoaded, setIsLoaded };
}
