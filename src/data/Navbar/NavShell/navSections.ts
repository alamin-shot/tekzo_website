/** Which nav item each part of the site belongs to. The longest match wins. */
export const NAV_SECTIONS: Record<string, readonly string[]> = {
  categories: ["/categories"],
  brands: ["/brands"],
  partners: ["/partners"],
  shop: ["/shop", "/new-arrival", "/new-arrival-products", "/featured-products", "/tags"],
  offers: ["/shop/offer", "/flash-sale"],
  marketplace: ["/marketplace", "/used-device", "/refurbished", "/sell-your-device"],
  discovery: ["/discovery", "/about-us", "/contact-us", "/blog", "/tekzo-care"],
  account: ["/login", "/dashboard"],
  wishlist: ["/dashboard/wishlist"],
  cart: ["/checkout", "/dashboard/my-bag"],
};
