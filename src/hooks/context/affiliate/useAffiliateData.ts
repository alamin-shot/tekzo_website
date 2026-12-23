import { useState } from "react";
import type {
  AffiliateProfile,
  AffiliateCoupon,
  AffiliateAddress,
  AffiliatePaymentMethod,
  AffiliateTransaction,
  AffiliateLink,
  AffiliatePromotedProduct,
} from "@/types/affiliate";
import {
  initialAffiliateProfile,
  initialAffiliateCoupons,
  initialAddresses,
  initialPaymentMethods,
  initialAffiliateOrders,
  initialTransactions,
  initialTrackingMetrics,
  initialAffiliateLinks,
  initialStoreProducts,
  initialPromotedProducts,
} from "@/data/Affiliate/mockData";

export function useAffiliateData() {
  const [profile, setProfile] = useState<AffiliateProfile>(initialAffiliateProfile);
  const [coupons, setCoupons] = useState<AffiliateCoupon[]>(initialAffiliateCoupons);
  const [addresses, setAddresses] = useState<AffiliateAddress[]>(initialAddresses);
  const [paymentMethods, setPaymentMethods] = useState<AffiliatePaymentMethod[]>(initialPaymentMethods);
  const [orders] = useState(initialAffiliateOrders);
  const [transactions, setTransactions] = useState<AffiliateTransaction[]>(initialTransactions);
  const [tracking, setTracking] = useState(initialTrackingMetrics);
  const [links, setLinks] = useState<AffiliateLink[]>(initialAffiliateLinks);
  const [storeProducts] = useState(initialStoreProducts);
  const [promotedProducts, setPromotedProducts] = useState<AffiliatePromotedProduct[]>(initialPromotedProducts);

  return {
    transactions, orders, tracking, setProfile, setAddresses, setPaymentMethods,
    paymentMethods, setTransactions, setCoupons, coupons, setLinks, links,
    promotedProducts, setPromotedProducts, profile, addresses, setTracking, storeProducts,
  };
}
