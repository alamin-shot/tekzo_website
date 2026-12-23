import { useState } from "react";

export function useSwiperSlider22() {
  const [isLoaded, setIsLoaded] = useState(false);

  return { isLoaded, setIsLoaded };
}
