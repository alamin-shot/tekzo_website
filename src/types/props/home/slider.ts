import type { Dispatch, ReactNode, SetStateAction } from "react";
import type { SwiperProps } from "swiper/react";

/** Swiper wrapper components that only take slides as children. */
export type SliderProps = {
  children?: ReactNode;
  /** Overrides the slider's default slidesPerView breakpoints. */
  breakpoints?: SwiperProps["breakpoints"];
  /** The class in theme.css with the same numbers as `breakpoints`. */
  slidesClass?: string;
};

/** LazySwiper: every <Swiper> prop, plus the IntersectionObserver margin. */
export type LazySwiperProps = SwiperProps & {
  rootMargin?: string;
};

/**
 * Homepage section props. Every field is a raw API payload (or slice of one)
 * passed down from the home route: `slidersData` (/sliders), `categoriesData`
 * (/categories), `brands` (/brands), `products` (section lists), `reels`,
 * `endAt` (flash-sale end), `companySetting` (/settings).
 */
export type HomeSectionProps = {
  slidersData?: unknown;
  categoriesData?: unknown;
  brands?: unknown;
  products?: unknown;
  reels?: unknown;
  endAt?: unknown;
  companySetting?: unknown;
  customerQuote?: unknown;
  title?: string;
};

/** A slider item (brand or category tile) rendered by Home/Brands/Brand or Home/Categories/Category. */
export type HomeItemProps = {
  item?: unknown;
};

/** Homepage FAQ accordion: the single open card (null = all closed). */
export type FaqOpenState = {
  openIndex: number | null;
  setOpenIndex: Dispatch<SetStateAction<number | null>>;
};

export type FaqCardProps = {
  index: number;
  question: ReactNode;
  children?: ReactNode;
};

/** One static FAQ entry rendered by HomeFAQ. */
export type FaqItem = {
  id: string;
  question: string;
  answer: ReactNode;
};
