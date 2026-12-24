import type { ReactNode } from "react";
import type { SwiperOptions } from "swiper/types";

export interface SteadySwiperProps {
  /** Swiper settings. Dots are always shown. */
  options: SwiperOptions;
  className?: string;
  children: ReactNode;
}
