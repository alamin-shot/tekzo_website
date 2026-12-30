/**
 * Delivery terms for product rich results, as published on /policy/delivery-policy.
 * Change them there first. No return terms: the shop does not promise a return period.
 */
const days = (minValue: number, maxValue: number) => ({ "@type": "QuantitativeValue", minValue, maxValue, unitCode: "DAY" });

export const SHIPPING_DETAILS = {
  "@type": "OfferShippingDetails",
  // The most a customer pays: 70 inside Dhaka, 120 outside, free on most orders from 1,000.
  shippingRate: { "@type": "MonetaryAmount", maxValue: 120, currency: "BDT" },
  shippingDestination: { "@type": "DefinedRegion", addressCountry: "BD" },
  deliveryTime: { "@type": "ShippingDeliveryTime", handlingTime: days(1, 2), transitTime: days(2, 5) },
};
