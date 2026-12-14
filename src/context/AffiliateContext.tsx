"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useDashboardTheme } from "@/context/DashboardThemeContext";
import {
  initialAddresses,
  initialAffiliateCoupons,
  initialAffiliateLinks,
  initialAffiliateOrders,
  initialAffiliateProfile,
  initialPaymentMethods,
  initialPromotedProducts,
  initialStoreProducts,
  initialTrackingMetrics,
  initialTransactions,
} from "@/lib/affiliate/mockData";
import { AFFILIATE_BASE, tabFromPath, TAB_TO_ROUTE } from "@/lib/affiliate/routes";
import type {
  AffiliateAddress,
  AffiliateCoupon,
  AffiliateLink,
  AffiliatePaymentMethod,
  AffiliateProfile,
  AffiliatePromotedProduct,
  AffiliateToast,
  AffiliateToastType,
  AffiliateTransaction,
} from "@/types/affiliate";
import type {
  AffiliateContextValue,
  AffiliateDerivedStats,
  CouponRequest,
  LinkRequest,
  PromotableProduct,
  RegisterRequest,
  WithdrawalRequest,
} from "@/types/props/affiliate";
import type { ChildrenProps } from "@/types/props/dashboard";

/**
 * Affiliate Programme state. Runs on demo data from src/lib/affiliate/mockData.ts;
 * every action below is the place a backend request goes once the affiliate API exists.
 * Theme and sidebar state come from the shared dashboard UI store, so the portal
 * follows the customer dashboard's light/dark choice.
 */
const AffiliateContext = createContext<AffiliateContextValue | null>(null);

const sameId = (a: string | number | null | undefined, b: string | number) =>
  String(a ?? "").toLowerCase() === String(b).toLowerCase();

const today = () => new Date().toISOString().split("T")[0];
const shortDate = (d = new Date()) => d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
const rand4 = () => Math.floor(1000 + Math.random() * 9000);

export function AffiliateProvider({ children }: ChildrenProps) {
  const pathname = usePathname();
  const router = useRouter();
  const ui = useDashboardTheme();

  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const activeRoute = pathname || AFFILIATE_BASE;
  const activeTab = tabFromPath(activeRoute);

  const navigateTo = useCallback((href: string) => router.push(href), [router]);
  const setActiveTab = useCallback((tab: string) => router.push(TAB_TO_ROUTE[tab] ?? AFFILIATE_BASE), [router]);

  // Danger zone re-locks whenever the user leaves its route.
  const [dangerUnlockedFor, setDangerUnlockedFor] = useState<string | null>(null);
  const isDangerZoneUnlocked = dangerUnlockedFor === activeRoute;
  const unlockDangerZone = useCallback(() => setDangerUnlockedFor(activeRoute), [activeRoute]);
  const lockDangerZone = useCallback(() => setDangerUnlockedFor(null), []);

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

  // ─── Toasts ────────────────────────────────────────────────────────────────
  const [toasts, setToasts] = useState<AffiliateToast[]>([]);
  const showToast = useCallback((message: string, type: AffiliateToastType = "success", title = "") => {
    const id = Date.now().toString() + Math.random().toString(36).substring(2, 6);
    setToasts((prev) => [...prev, { id, message, type, title }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3800);
  }, []);
  const removeToast = useCallback((id: string | number) => setToasts((prev) => prev.filter((t) => t.id !== id)), []);

  // ─── Derived statistics ────────────────────────────────────────────────────
  const derivedStats = useMemo<AffiliateDerivedStats>(() => {
    const sum = <T,>(list: T[], pick: (x: T) => number) => list.reduce((s, x) => s + (Number(pick(x)) || 0), 0);
    const txnSum = (type: string, status: string) =>
      sum(transactions.filter((t) => t.type === type && t.status === status), (t) => t.amount);

    const totalOrdersCount = orders.length;
    const grossSalesTotal = sum(orders, (o) => o.orderValue);
    const approvedCommissions = sum(
      orders.filter((o) => o.commissionStatus === "Approved" || o.commissionStatus === "Disbursed"),
      (o) => o.commission,
    );
    const pendingCommissions = sum(orders.filter((o) => o.commissionStatus === "Pending Clearance"), (o) => o.commission);
    const totalBonuses = txnSum("Performance Bonus", "Completed");
    const totalPayouts = txnSum("Payout Withdrawn", "Completed");
    const pendingPayouts = txnSum("Payout Withdrawn", "Processing");
    const totalAdjustments = txnSum("Return Adjustment", "Completed");
    const totalClicks = tracking.totalClicks;

    return {
      totalOrdersCount,
      deliveredOrders: orders.filter((o) => o.status === "Delivered").length,
      grossSalesTotal,
      approvedCommissions,
      pendingCommissions,
      lifetimeEarnings: approvedCommissions + totalBonuses,
      totalPayouts,
      pendingPayouts,
      totalBonuses,
      totalAdjustments,
      availableBalance: Math.max(0, approvedCommissions + totalBonuses - totalPayouts - pendingPayouts - totalAdjustments),
      totalClicks,
      conversionRate: `${totalClicks > 0 ? ((totalOrdersCount / totalClicks) * 100).toFixed(2) : "0.00"}%`,
      averageOrderValue: totalOrdersCount > 0 ? Math.round(grossSalesTotal / totalOrdersCount) : 0,
    };
  }, [orders, transactions, tracking.totalClicks]);

  const copyToClipboard = useCallback(
    async (text: string, label = "Item") => {
      try {
        if (navigator?.clipboard?.writeText) {
          await navigator.clipboard.writeText(text);
        } else {
          const textarea = document.createElement("textarea");
          textarea.value = text;
          textarea.style.position = "fixed";
          textarea.style.opacity = "0";
          document.body.appendChild(textarea);
          textarea.select();
          document.execCommand("copy");
          document.body.removeChild(textarea);
        }
        showToast(`Copied ${label} to clipboard: ${text}`, "success", "Copied!");
        return true;
      } catch {
        showToast("Failed to copy to clipboard", "error");
        return false;
      }
    },
    [showToast],
  );

  // ─── Profile ───────────────────────────────────────────────────────────────
  const updateProfile = useCallback(
    async (data: Partial<AffiliateProfile>) => {
      setProfile((prev) => ({ ...prev, ...data }));
      showToast("Affiliate profile updated successfully.", "success", "Profile Saved");
      return true;
    },
    [showToast],
  );

  // ─── Addresses ─────────────────────────────────────────────────────────────
  const addAddress = useCallback(
    async (data: Partial<AffiliateAddress>) => {
      const newAddress: AffiliateAddress = {
        id: `ADDR-${Date.now().toString().slice(-4)}`,
        title: "",
        fullName: "",
        phone: "",
        streetAddress: "",
        area: "",
        city: "",
        postalCode: "",
        addressType: "Home",
        country: "Bangladesh",
        ...data,
        isDefaultShipping: data.isDefaultShipping || false,
        isDefaultBilling: data.isDefaultBilling || false,
      };
      setAddresses((prev) => [
        newAddress,
        ...prev.map((a) => ({
          ...a,
          isDefaultShipping: newAddress.isDefaultShipping ? false : a.isDefaultShipping,
          isDefaultBilling: newAddress.isDefaultBilling ? false : a.isDefaultBilling,
        })),
      ]);
      showToast("New address added to your address book.", "success", "Address Added");
      return newAddress;
    },
    [showToast],
  );

  const editAddress = useCallback(
    async (id: string, data: Partial<AffiliateAddress>) => {
      setAddresses((prev) =>
        prev.map((a) =>
          a.id === id
            ? { ...a, ...data }
            : {
                ...a,
                isDefaultShipping: data.isDefaultShipping ? false : a.isDefaultShipping,
                isDefaultBilling: data.isDefaultBilling ? false : a.isDefaultBilling,
              },
        ),
      );
      showToast("Address details updated successfully.", "success", "Address Updated");
      return true;
    },
    [showToast],
  );

  const deleteAddress = useCallback(
    async (id: string) => {
      setAddresses((prev) => prev.filter((a) => a.id !== id));
      showToast("Address removed from your address book.", "info", "Address Deleted");
      return true;
    },
    [showToast],
  );

  const setDefaultAddress = useCallback(
    async (id: string, type: "shipping" | "billing" | "both" = "both") => {
      setAddresses((prev) =>
        prev.map((a) => ({
          ...a,
          isDefaultShipping: type === "billing" ? a.isDefaultShipping : a.id === id,
          isDefaultBilling: type === "shipping" ? a.isDefaultBilling : a.id === id,
        })),
      );
      showToast(`Default address updated for ${type}.`, "success", "Preferences Updated");
      return true;
    },
    [showToast],
  );

  // ─── Payment methods ───────────────────────────────────────────────────────
  const addPaymentMethod = useCallback(
    async (data: Partial<AffiliatePaymentMethod>) => {
      const masked =
        data.type === "bank"
          ? `•••• •••• ${data.accountNumber ? data.accountNumber.slice(-4) : "0000"}`
          : `${data.walletNumber ? data.walletNumber.slice(0, 5) : "01700"} ••• ${data.walletNumber ? data.walletNumber.slice(-3) : "000"}`;
      const newMethod: AffiliatePaymentMethod = {
        id: `PM-${Date.now().toString().slice(-4)}`,
        type: "bank",
        name: "",
        createdAt: today(),
        maskedNumber: masked,
        ...data,
        isDefault: data.isDefault || false,
      };
      setPaymentMethods((prev) => [
        ...(newMethod.isDefault ? prev.map((m) => ({ ...m, isDefault: false })) : prev),
        newMethod,
      ]);
      showToast("Payment method saved successfully.", "success", "Payment Method Added");
      return newMethod;
    },
    [showToast],
  );

  const editPaymentMethod = useCallback(
    async (id: string, data: Partial<AffiliatePaymentMethod>) => {
      setPaymentMethods((prev) =>
        prev.map((pm) => (pm.id === id ? { ...pm, ...data } : data.isDefault ? { ...pm, isDefault: false } : pm)),
      );
      showToast("Payment method updated.", "success", "Changes Saved");
      return true;
    },
    [showToast],
  );

  const deletePaymentMethod = useCallback(
    async (id: string) => {
      setPaymentMethods((prev) => prev.filter((pm) => pm.id !== id));
      showToast("Payment method removed.", "info", "Payment Method Deleted");
      return true;
    },
    [showToast],
  );

  const setDefaultPaymentMethod = useCallback(
    async (id: string) => {
      setPaymentMethods((prev) => prev.map((pm) => ({ ...pm, isDefault: pm.id === id })));
      showToast("Default payout method updated.", "success", "Default Changed");
      return true;
    },
    [showToast],
  );

  // ─── Withdrawals ───────────────────────────────────────────────────────────
  const requestWithdrawal = useCallback(
    async ({ amount, paymentMethodId, note }: WithdrawalRequest) => {
      const parsed = Number(amount);
      if (!parsed || parsed <= 0) {
        showToast("Please enter a valid withdrawal amount.", "error", "Invalid Amount");
        return { success: false, error: "Invalid amount" };
      }
      if (parsed > derivedStats.availableBalance) {
        showToast(
          `Amount exceeds your available balance of ৳${derivedStats.availableBalance.toLocaleString()}.`,
          "error",
          "Insufficient Balance",
        );
        return { success: false, error: "Insufficient balance" };
      }
      if (parsed < 1500) {
        showToast("Minimum withdrawal threshold is ৳1,500.", "error", "Threshold Not Met");
        return { success: false, error: "Minimum threshold is ৳1,500" };
      }

      const pm = paymentMethods.find((p) => p.id === paymentMethodId) || paymentMethods[0];
      const now = new Date();
      const txn: AffiliateTransaction = {
        id: `TXN-${now.getFullYear()}-${rand4()}`,
        date: now.toISOString(),
        formattedDate: now.toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }),
        type: "Payout Withdrawn",
        amount: parsed,
        direction: "debit",
        channel: pm ? `${pm.bankName || pm.name} (${pm.maskedNumber})` : "Bank Transfer",
        status: "Processing",
        referenceId: `WD-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}`,
        description: note || `Affiliate payout request via ${pm?.name || "Bank Transfer"}`,
      };
      setTransactions((prev) => [txn, ...prev]);
      showToast(
        `Withdrawal request for ৳${parsed.toLocaleString()} submitted. Processing usually takes 24–48 hours.`,
        "success",
        "Payout Requested",
      );
      return { success: true, transaction: txn };
    },
    [derivedStats.availableBalance, paymentMethods, showToast],
  );

  // ─── Coupons ───────────────────────────────────────────────────────────────
  const requestCustomCoupon = useCallback(
    async (data: CouponRequest) => {
      const code = data.code.toUpperCase().replace(/\s+/g, "");
      const coupon: AffiliateCoupon = {
        id: `CPN-${Date.now().toString().slice(-4)}`,
        code,
        discountType: data.discountType || "percentage",
        discountValue: Number(data.discountValue) || 10,
        description: data.description || "Custom affiliate promotion code",
        minOrderAmount: Number(data.minOrderAmount) || 2000,
        maxDiscount: Number(data.maxDiscount) || 1500,
        usesCount: 0,
        totalSalesGenerated: 0,
        affiliateEarnings: 0,
        status: "Active",
        expiresAt: data.expiresAt || "2026-12-31",
        createdAt: today(),
      };
      setCoupons((prev) => [coupon, ...prev]);
      showToast(`Affiliate coupon ${code} created and activated!`, "success", "Coupon Created");
      return coupon;
    },
    [showToast],
  );

  const deleteCoupon = useCallback(
    (idOrCode: string) => {
      setCoupons((prev) => prev.filter((c) => !sameId(c.id, idOrCode) && !sameId(c.code, idOrCode)));
      showToast("Coupon deleted successfully.", "info", "Coupon Deleted");
    },
    [showToast],
  );

  const deleteMultipleCoupons = useCallback(
    (idsOrCodes: string[]) => {
      const set = new Set(idsOrCodes.map((s) => s.toLowerCase()));
      setCoupons((prev) => prev.filter((c) => !set.has(c.id.toLowerCase()) && !set.has(c.code.toLowerCase())));
      showToast(`${idsOrCodes.length} coupon(s) deleted successfully.`, "info", "Coupons Deleted");
    },
    [showToast],
  );

  const updateCouponExpiry = useCallback(
    (idOrCode: string, updates: Partial<AffiliateCoupon>) => {
      const target = coupons.find((c) => sameId(c.id, idOrCode) || sameId(c.code, idOrCode));
      if (!target) return;
      setCoupons((prev) => prev.map((c) => (c.id === target.id ? { ...c, ...updates } : c)));
      showToast(`Coupon "${updates.code || target.code}" updated successfully.`, "success", "Coupon Updated");
    },
    [coupons, showToast],
  );

  // ─── Tracking links ────────────────────────────────────────────────────────
  const createTrackingLink = useCallback(
    async (data: LinkRequest) => {
      const slug = data.customSlug?.trim()
        ? data.customSlug.trim().toLowerCase().replace(/[^a-z0-9-_]/g, "")
        : `lnk-${rand4()}`;
      const link: AffiliateLink = {
        id: `LNK-${rand4()}`,
        linkCode: slug,
        title: data.title || (data.destinationType === "product" ? data.targetProductName || "" : "Custom Campaign Link"),
        destinationType: data.destinationType || "general",
        targetPath: data.targetPath || "/",
        targetProductId: data.targetProductId ?? null,
        targetProductName: data.targetProductName || "Store Destination",
        campaignName: data.campaignName || "custom-campaign",
        utmSource: data.utmSource || "affiliate",
        utmMedium: data.utmMedium || "partner",
        createdAt: today(),
        status: "Active",
        totalClicks: 0,
        uniqueVisitors: 0,
        ordersCount: 0,
        totalSales: 0,
        totalCommission: 0,
        conversionRate: "0.00%",
        epc: 0,
        sourcesBreakdown: [
          {
            source: data.utmSource ? data.utmSource.charAt(0).toUpperCase() + data.utmSource.slice(1) : "Direct",
            clicks: 0,
            uniques: 0,
            orders: 0,
            revenue: 0,
            commission: 0,
          },
        ],
        devicesBreakdown: { mobile: 0, desktop: 0, tablet: 0 },
        geoBreakdown: [],
      };
      setLinks((prev) => [link, ...prev]);
      showToast(`Tracking link "${link.title}" created successfully!`, "success", "Link Generated");
      return link;
    },
    [showToast],
  );

  const toggleLinkStatus = useCallback(
    (linkId: string) => {
      const target = links.find((l) => l.id === linkId);
      if (!target) return;
      const next = target.status === "Active" ? "Paused" : "Active";
      setLinks((prev) => prev.map((l) => (l.id === linkId ? { ...l, status: next } : l)));
      showToast(`Link "${target.title}" is now ${next}.`, "info", "Status Updated");
    },
    [links, showToast],
  );

  const deleteLink = useCallback(
    (linkId: string) => {
      setLinks((prev) => prev.filter((l) => l.id !== linkId));
      showToast("Tracking link removed from active listings.", "info", "Link Deleted");
    },
    [showToast],
  );

  const getLinkById = useCallback(
    (linkId: string | null | undefined) =>
      linkId ? links.find((l) => sameId(l.id, linkId) || sameId(l.linkCode, linkId)) || null : null,
    [links],
  );

  // ─── Promoted products ─────────────────────────────────────────────────────
  const addPromotedProduct = useCallback(
    (product: PromotableProduct | null | undefined) => {
      if (!product) return null;
      const slug = product.slug || product.productSlug || `product-${product.id}`;
      const name = product.name || product.product_name || product.productName || "Selected Product";
      const price = Number(product.price || product.final_price || 0);
      const regularPrice = Number(product.regularPrice || product.regular_price || price);
      const pickName = (v: PromotableProduct["category"]) => (typeof v === "string" ? v : v?.name);
      const category = pickName(product.category) || "Gadgets";
      const brand = pickName(product.brand) || "Tekzo";
      const image =
        product.image || product.product_image || product.productImage || product.thumbnail || "/about-section-features/affiliate.webp";
      const baseUrl = "https://www.tekzo.com.bd";

      const running = promotedProducts.find(
        (p) => (sameId(p.productSlug, slug) || String(p.productId) === String(product.id)) && p.status === "Running",
      );
      if (running) {
        showToast(`"${running.productName}" is already actively running in tracking.`, "error", "Already Running");
        return null;
      }

      const zeroSource = (source: string) => ({ source, clicks: 0, uniques: 0, purchases: 0, commission: 0, conversionRate: "0.00%" });
      const promo: AffiliatePromotedProduct = {
        id: `PROMO-${Math.floor(100 + Math.random() * 900)}`,
        productId: Number(product.id) || rand4(),
        productName: name,
        productSlug: slug,
        productImage: image,
        category,
        brand,
        price,
        regularPrice,
        discountAmount: regularPrice > price ? regularPrice - price : 0,
        commissionRate: 8,
        addedDate: shortDate(),
        status: "Running",
        affiliateLink: `${baseUrl}/product/${slug}?ref=${tracking.masterCode}`,
        shortUrl: `${baseUrl}/go/${slug}`,
        linkCode: slug,
        totalClicks: 0,
        uniqueVisitors: 0,
        totalPurchases: 0,
        totalCommission: 0,
        grossRevenue: 0,
        conversionRate: "0.00%",
        epc: 0,
        sourcesBreakdown: ["YouTube", "Facebook", "Instagram", "Google", "Direct"].map(zeroSource),
        devicesBreakdown: { mobile: 0, desktop: 0, tablet: 0 },
        geoBreakdown: [],
      };

      setPromotedProducts((prev) => [promo, ...prev]);
      setLinks((prev) =>
        prev.some((l) => l.linkCode === slug)
          ? prev
          : [
              {
                id: `LNK-${rand4()}`,
                linkCode: slug,
                title: `${name} (Promoted Product)`,
                destinationType: "product",
                targetPath: `/product/${slug}`,
                targetProductId: promo.productId,
                targetProductName: name,
                campaignName: "promoted-product",
                utmSource: "affiliate",
                utmMedium: "product-page",
                createdAt: today(),
                status: "Active",
                totalClicks: 0,
                uniqueVisitors: 0,
                ordersCount: 0,
                totalSales: 0,
                totalCommission: 0,
                conversionRate: "0.00%",
                epc: 0,
                sourcesBreakdown: [],
                devicesBreakdown: { mobile: 0, desktop: 0, tablet: 0 },
                geoBreakdown: [],
              },
              ...prev,
            ],
      );
      showToast(`"${name}" added to your tracking promotions list!`, "success", "Product Added");
      return promo;
    },
    [tracking.masterCode, promotedProducts, showToast],
  );

  const matchesPromo = (item: AffiliatePromotedProduct, key: string | number) =>
    sameId(item.id, key) || String(item.productId) === String(key) || sameId(item.productSlug, key);

  const toggleProductPromotionStatus = useCallback(
    (idOrSlug: string | number, desiredStatus?: string) => {
      const target = promotedProducts.find((p) => matchesPromo(p, idOrSlug));
      if (!target) return;
      const next = desiredStatus ?? (target.status === "Running" ? "Closed" : "Running");
      setPromotedProducts((prev) =>
        prev.map((p) =>
          p.id === target.id
            ? { ...p, status: next, closedDate: next === "Closed" ? p.closedDate || shortDate() : undefined }
            : p,
        ),
      );
      showToast(
        `Tracking for "${target.productName}" is now ${next === "Running" ? "ON (Running)" : "OFF (Closed)"}.`,
        "info",
        "Tracking Updated",
      );
    },
    [promotedProducts, showToast],
  );

  const deletePromotedProduct = useCallback(
    (idOrSlug: string | number) => {
      setPromotedProducts((prev) => prev.filter((p) => !matchesPromo(p, idOrSlug)));
      showToast("Product removed from your promoted list.", "info", "Product Removed");
    },
    [showToast],
  );

  const deleteMultiplePromotedProducts = useCallback(
    (keys: (string | number)[]) => {
      setPromotedProducts((prev) => prev.filter((p) => !keys.some((k) => matchesPromo(p, k))));
      showToast(`${keys.length} product(s) removed from your promoted list.`, "info", "Products Removed");
    },
    [showToast],
  );

  const getPromotedProductById = useCallback(
    (idOrSlug: string | number | null | undefined) =>
      idOrSlug == null ? null : promotedProducts.find((p) => matchesPromo(p, idOrSlug)) || null,
    [promotedProducts],
  );

  // ─── Simulated auth (replace with the affiliate auth API) ──────────────────
  const login = useCallback(async () => {
    setIsAuthenticated(true);
    showToast(`Welcome back, ${profile.name}!`, "success", "Signed In");
    return true;
  }, [profile.name, showToast]);

  const register = useCallback(
    async (form: RegisterRequest) => {
      setIsAuthenticated(true);
      if (form.name) {
        setProfile((prev) => ({
          ...prev,
          name: form.name || prev.name,
          email: form.email || prev.email,
          phone: form.phone || prev.phone,
          socialChannel: form.channel || prev.socialChannel,
        }));
      }
      showToast("Affiliate partner account registered successfully!", "success", "Welcome to Tekzo!");
      return true;
    },
    [showToast],
  );

  const logout = useCallback(() => {
    setIsAuthenticated(false);
    showToast("You have been signed out of the affiliate portal.", "info", "Signed Out");
  }, [showToast]);

  const value: AffiliateContextValue = {
    isAuthenticated,
    setIsAuthenticated,
    activeRoute,
    navigateTo,
    activeTab,
    setActiveTab,
    profile,
    updateProfile,
    coupons,
    setCoupons,
    requestCustomCoupon,
    updateCoupon: updateCouponExpiry,
    updateCouponExpiry,
    deleteCoupon,
    deleteMultipleCoupons,
    addresses,
    addAddress,
    editAddress,
    deleteAddress,
    setDefaultAddress,
    paymentMethods,
    addPaymentMethod,
    editPaymentMethod,
    deletePaymentMethod,
    setDefaultPaymentMethod,
    orders,
    transactions,
    requestWithdrawal,
    tracking,
    setTracking,
    links,
    setLinks,
    storeProducts,
    promotedProducts,
    setPromotedProducts,
    addPromotedProduct,
    toggleProductPromotionStatus,
    deletePromotedProduct,
    deleteMultiplePromotedProducts,
    getPromotedProductById,
    createTrackingLink,
    toggleLinkStatus,
    deleteLink,
    getLinkById,
    derivedStats,
    copyToClipboard,
    login,
    register,
    logout,
    toasts,
    showToast,
    removeToast,
    theme: ui.theme,
    isLight: ui.isLight,
    toggleTheme: ui.toggleTheme,
    setTheme: ui.setTheme,
    isSidebarCollapsed: ui.isSidebarCollapsed,
    toggleSidebar: ui.toggleSidebar,
    isDangerZoneUnlocked,
    unlockDangerZone,
    lockDangerZone,
  };

  return <AffiliateContext.Provider value={value}>{children}</AffiliateContext.Provider>;
}

export function useAffiliate(): AffiliateContextValue {
  const context = useContext(AffiliateContext);
  if (!context) throw new Error("useAffiliate must be used within an AffiliateProvider");
  return context;
}
