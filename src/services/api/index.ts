// Barrel for the domain fetchers, imported as `@/services/api`.
// Split by domain (was lib/api until Dec 2026).
//
// Note (AUDIT_NOTES 8c): three Client Components import from here
// (checkout page, OrderReassurance, used-device ProductReview), so nothing in
// services/api may import "server-only" until the bug-fix pass.

export { getSettings, getSeoPage, getPopupDialog } from "./settings";
export { getDistricts } from "./location";
export {
  getSliders,
  getAllBrands,
  getBrands,
  getBrandProducts,
  getCategoryTree,
  getCategories,
  getHomeCategories,
  getCategoryProducts,
  getCategoryInfo,
  getCategoryProductsBySlug,
} from "./catalog";
export {
  getFeaturedProducts,
  getProduct,
  getProductReviews,
  getRelatedProducts,
  getHomeNewArrivalProducts,
  getNewArrivalProducts,
} from "./product";
export { getFlashSaleData, getOffers, getOfferWithProducts, getShopProducts } from "./offers";
export {
  getHomePreOwnedProducts,
  getGroupedPreOwnedProducts,
  getPreOwnedBrands,
  getUsedDevices,
  getPreOwnedProducts,
  getUsedDeviceProduct,
  getPreOwnedRelatedProducts,
  getConditions,
  getStorages,
  getRefurbishedProducts,
  getRefurbisheds,
  getRefurbishedBrands,
} from "./devices";
export {
  getNews,
  getBlogs,
  getFeaturedBlog,
  getRecentBlogs,
  getPopularBlogs,
  getTrendingBlogs,
  getBlogBySlug,
  getBlogsByTag,
  getReels,
  getPolicies,
  getPolicyBySlug,
  getFaqs,
  getOutlets,
  getCareers,
  getTeamMembers,
  getJobDetails,
} from "./content";
export { getOrderStatuses } from "./orderStatuses";
