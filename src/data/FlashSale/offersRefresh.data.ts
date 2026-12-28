/**
 * How long offer data is kept, in seconds. The POS refreshes it on every save, but
 * nobody saves anything when an offer starts or ends, so it also refreshes by itself.
 */
export const OFFERS_REFRESH_SECONDS = 600;
