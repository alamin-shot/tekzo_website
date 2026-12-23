import { useState } from "react";

export function useSwiperSlider4() {
  const [isLoaded, setIsLoaded] = useState(false);

  return { isLoaded, setIsLoaded };
}
