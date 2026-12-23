import { useState } from "react";

export function useUsedDeviceSlider() {
  const [isLoaded, setIsLoaded] = useState(false);

  return { isLoaded, setIsLoaded };
}
