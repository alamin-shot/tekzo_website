/** LiveProductModal: the raw reels, opened at `initialIndex`. */
export type LiveProductModalProps = {
  isOpen: boolean;
  onClose: () => void;
  products?: unknown;
  initialIndex?: number;
};

/** Video-or-image player inside the reels modal. */
export type MediaPlayerProps = {
  src: unknown;
  autoPlay?: boolean;
  muted?: boolean;
  loop?: boolean;
  playsInline?: boolean;
  preload?: string;
  className?: string;
  onMuteToggle?: () => void;
  showMuteBtn?: boolean;
  isMuted?: boolean;
};

/** Product panel next to a reel (raw reel item). */
export type ReelProductDetailProps = {
  product: unknown;
  onClose: () => void;
  isMobile: boolean;
};

/** Mobile / desktop reel tracks. */
export type ReelTrackProps = {
  products: unknown;
  index: number;
  muted: boolean;
  onNavigate: (dir: number) => void;
  onMuteToggle: () => void;
  onClose: () => void;
};

/** FeaturedProductsList (/featured-products grid). */
export type FeaturedProductsListProps = {
  products?: unknown;
  searchQuery?: string;
};

/** Home/Brands/Brand slider. */
export type BrandSliderProps = {
  brandsData?: unknown;
};
