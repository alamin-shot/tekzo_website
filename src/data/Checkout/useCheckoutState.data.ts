// The checkout layout's inline scripts set these globals before hydration;
// read them as an external store so the server renders the defaults and the
// client picks up the real values without a mismatch or an effect.
export const DEFAULT_CHECKOUT_BANNER = "/loginPage/contact-about-bg.webp";
