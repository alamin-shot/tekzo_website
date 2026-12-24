import Image from "next/image";
import type { BannerProps } from "@/types/props/catalog";
import { nodeOf, str } from "@/lib/render";
import SearchBar from "./SearchBar";

// Non-home pages only. Deliberately has zero reference to swiper anywhere
// in its module graph — an earlier version routed the homepage hero
// through a `dynamic(() => import("./HomeHeroBanner"))` inside this same
// component, but Next still preloaded that chunk on every page rendering
// <Banner> (contact-us, outlets, etc.) because the client-reference
// manifest is built per-module, not per runtime branch — the `from`
// prop check doesn't stop the chunk from being requested. Splitting the
// homepage hero into its own top-level component (HomeBanner, rendered
// only by HomePage.jsx) is what actually keeps swiper off these routes.
// hideImageOnMobile: hides only the banner image below lg (phones + tablets);
// the SearchBar above it stays visible.
// h1: pages with no heading of their own pass `h1` (uses `title`) or
// `h1="Custom text"` to get a visually hidden <h1> — the banner title is only
// in the image, so without this the page has no H1 for search/AI engines.
// Leave it off on pages that already render their own <h1>.
const Banner = ({ image, title, hideImageOnMobile = false, h1 }: BannerProps) => {
  return (
    <div className="relative">
      {h1 ? <h1 className="sr-only">{nodeOf(h1 === true ? title : h1)}</h1> : nodeOf(h1)}
      <SearchBar />

      <div className={`${hideImageOnMobile ? "hidden lg:block " : ""}relative`}>
        {/* Height follows the image's own shape (h-auto), so the whole banner
            shows on every screen instead of being cropped to a fixed height. */}
        <div className="rounded-2xl lg:rounded-[40px] overflow-hidden">
          <Image
            src={str(image) || "/placeholder.jpg"}
            alt={str(title) ?? ""}
            className="block w-full h-auto rounded-2xl lg:rounded-[40px]"
            height={344}
            width={1920}
            quality={90}
            sizes="100vw"
            // Hidden on phones there: lazy, so they don't download it.
            preload={!hideImageOnMobile}
            fetchPriority="high"
          />
        </div>
      </div>
    </div>
  );
};

export default Banner;
