import { useState } from "react";

export function useSwiperSlider3() {
  const [isLoaded, setIsLoaded] = useState(false);

  return { isLoaded, setIsLoaded };
}
