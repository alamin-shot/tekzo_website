import type { CSSProperties } from "react";

/** Home/Categories/Category slider. */
export type CategorySliderProps = {
  categoriesData?: unknown;
};

/** A style object that also sets CSS custom properties (e.g. `--swiper-wrapper-display`). */
export type CssVarStyle = CSSProperties & Record<`--${string}`, string>;
