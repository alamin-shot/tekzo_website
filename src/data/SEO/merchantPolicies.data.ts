/**
 * Delivery and return terms for product rich results, as published on
 * /policy/delivery-policy and /policy/return-policy. Change them there first.
 */
const days = (minValue: number, maxValue: number) => ({ "@type": "QuantitativeValue", minValue, maxValue, unitCode: "DAY" });

export const SHIPPING_DETAILS = {
  "@type": "OfferShippingDetails",
  // The most a customer pays: 70 inside Dhaka, 120 outside, free on most orders from 1,000.
  shippingRate: { "@type": "MonetaryAmount", maxValue: 120, currency: "BDT" },
  shippingDestination: { "@type": "DefinedRegion", addressCountry: "BD" },
  deliveryTime: { "@type": "ShippingDeliveryTime", handlingTime: days(1, 2), transitTime: days(2, 5) },
};

export const RETURN_POLICY = {
  "@type": "MerchantReturnPolicy",
  applicableCountry: "BD",
  returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
  merchantReturnDays: 15,
  returnMethod: ["https://schema.org/ReturnByMail", "https://schema.org/ReturnInStore"],
  returnFees: "https://schema.org/FreeReturn",
};
