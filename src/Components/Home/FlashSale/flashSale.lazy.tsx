import dynamic from "next/dynamic";

// swiper only ships to routes that actually render a slider — see
// Banner.jsx for why this has to be a dynamic import at the call site
// rather than just inside FlashSaleSliders itself.
export const FlashSaleSliders = dynamic(() => import("./FlashSaleSliders"));
