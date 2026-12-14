"use client";
import type { FormEvent, SyntheticEvent } from "react";
import { useProductSearch } from "@/hooks/useProductSearch";
import { fromSearchProduct, fromStoreProduct } from "@/lib/affiliate/searchResults";
import type { AffiliateCoupon, AffiliatePromotedProduct } from "@/types/affiliate";
import type { CalendarPickerProps, DiscountType, DiscountTypeDropdownProps, PromoterResult } from "@/types/props/affiliate";

type ConfirmModalState =
  | { isOpen: boolean; scope: "product"; item: AffiliatePromotedProduct | null }
  | { isOpen: boolean; scope: "coupon"; item: AffiliateCoupon | null };

type EditCouponState = {
  isOpen: boolean;
  coupon: AffiliateCoupon | null;
  code: string;
  discountType: DiscountType;
  discountValue: string;
  minOrderAmount: string;
  maxDiscount: string;
  description: string;
  status: string;
  expiresAt: string;
  hasExpiry: boolean;
};

import React, { useState, useMemo, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useAffiliate } from "@/context/AffiliateContext";
import {
  AlertTriangle,
  Trash2,
  Package,
  Tag,
  Search,
  Calendar,
  Clock,
  CheckCircle2,
  X,
  ShieldAlert,
  Power,
  Plus,
  Loader2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Percent,
  Coins,
  Check,
  Edit3,
  Copy,
  ExternalLink,
  ArrowRight,
  AlertCircle,
} from "lucide-react";

// ─── Reusable Premium Discount Type Dropdown ───
function DiscountTypeDropdown({ value, onChange }: DiscountTypeDropdownProps) {
  const { theme } = useAffiliate();
  const isLight = theme === "light";
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <label
        className={`block font-semibold mb-1 ${
          isLight ? "text-slate-700" : "text-dash-text-secondary"
        }`}
      >
        Discount Type
      </label>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className={`w-full px-3.5 py-2.5 rounded-xl border flex items-center justify-between transition cursor-pointer group ${
          isLight
            ? "bg-slate-50 border-slate-200 hover:border-sky-400 text-slate-900 shadow-xs"
            : "bg-dash-surface border-dash-border hover:border-sky-500/50 text-dash-text-primary shadow-inner"
        }`}
      >
        <div className="flex items-center gap-2">
          <span
            className={`w-5 h-5 rounded-lg flex items-center justify-center font-bold text-xs ${
              isLight ? "bg-sky-50 text-sky-600" : "bg-sky-500/15 text-sky-400"
            }`}
          >
            {value === "percentage" ? "%" : "৳"}
          </span>
          <span className="font-semibold text-xs">
            {value === "percentage" ? "Percentage (%)" : "Flat Amount (৳)"}
          </span>
        </div>
        <ChevronDown
          className={`w-3.5 h-3.5 transition-transform duration-200 ${
            isOpen
              ? isLight
                ? "rotate-180 text-sky-600"
                : "rotate-180 text-sky-400"
              : isLight
              ? "text-slate-400 group-hover:text-sky-600"
              : "text-dash-text-muted group-hover:text-sky-400"
          }`}
        />
      </button>

      {isOpen && (
        <div
          className={`absolute left-0 right-0 top-full mt-1.5 z-40 rounded-2xl p-1.5 shadow-2xl space-y-1 animate-in fade-in-50 zoom-in-95 duration-150 border ${
            isLight
              ? "bg-white border-slate-200 shadow-xl"
              : "bg-dash-card/95 backdrop-blur-xl border-dash-border"
          }`}
        >
          <button
            type="button"
            onClick={() => {
              onChange("percentage");
              setIsOpen(false);
            }}
            className={`w-full p-2.5 rounded-xl flex items-center justify-between text-left transition cursor-pointer ${
              value === "percentage"
                ? isLight
                  ? "bg-sky-50 text-sky-700 border border-sky-200"
                  : "bg-sky-500/15 text-sky-400 border border-sky-500/30"
                : isLight
                ? "hover:bg-slate-50 text-slate-800"
                : "hover:bg-dash-surface text-dash-text-primary"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <div
                className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs ${
                  isLight ? "bg-sky-100 text-sky-600" : "bg-sky-500/20 text-sky-400"
                }`}
              >
                %
              </div>
              <div>
                <p className="font-bold text-xs">Percentage (%)</p>
                <p
                  className={`text-[10px] ${
                    isLight ? "text-slate-500" : "text-dash-text-muted"
                  }`}
                >
                  Deduct % discount from customer cart
                </p>
              </div>
            </div>
            {value === "percentage" && (
              <Check className={`w-4 h-4 ${isLight ? "text-sky-600" : "text-sky-400"}`} />
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              onChange("flat");
              setIsOpen(false);
            }}
            className={`w-full p-2.5 rounded-xl flex items-center justify-between text-left transition cursor-pointer ${
              value === "flat"
                ? isLight
                  ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                  : "bg-sky-500/15 text-sky-400 border border-sky-500/30"
                : isLight
                ? "hover:bg-slate-50 text-slate-800"
                : "hover:bg-dash-surface text-dash-text-primary"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <div
                className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs ${
                  isLight
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-emerald-500/20 text-emerald-400"
                }`}
              >
                ৳
              </div>
              <div>
                <p className="font-bold text-xs">Flat Amount (৳)</p>
                <p
                  className={`text-[10px] ${
                    isLight ? "text-slate-500" : "text-dash-text-muted"
                  }`}
                >
                  Direct cash discount deducted from total
                </p>
              </div>
            </div>
            {value === "flat" && (
              <Check
                className={`w-4 h-4 ${
                  isLight ? "text-emerald-600" : "text-emerald-400"
                }`}
              />
            )}
          </button>
        </div>
      )}
    </div>
  );
}

// ─── Reusable Easy-Access Premium UI Calendar ───
function CalendarPicker({ selectedDate, onSelectDate }: CalendarPickerProps) {
  const { theme } = useAffiliate();
  const isLight = theme === "light";
  const [viewDate, setViewDate] = useState(() => {
    if (selectedDate) {
      const parts = String(selectedDate).split("-");
      if (parts.length === 3) {
        const y = Number(parts[0]);
        const m = Number(parts[1]) - 1;
        if (!isNaN(y) && !isNaN(m)) return new Date(y, m, 1);
      }
    }
    return new Date(2026, 11, 1);
  });

  const [prevDate, setPrevDate] = useState(selectedDate);
  if (selectedDate !== prevDate) {
    setPrevDate(selectedDate);
    if (selectedDate) {
      const parts = String(selectedDate).split("-");
      if (parts.length === 3) {
        const y = Number(parts[0]);
        const m = Number(parts[1]) - 1;
        if (!isNaN(y) && !isNaN(m)) setViewDate(new Date(y, m, 1));
      }
    }
  }

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];

  const grid = useMemo(() => {
    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();
    const firstDayOfWeek = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();
    const prevMonthTotalDays = new Date(year, month, 0).getDate();
    const cells = [];

    for (let i = firstDayOfWeek - 1; i >= 0; i--) {
      const dayNum = prevMonthTotalDays - i;
      const prevDate = new Date(year, month - 1, dayNum);
      const mm = String(prevDate.getMonth() + 1).padStart(2, "0");
      const dd = String(dayNum).padStart(2, "0");
      cells.push({
        day: dayNum,
        dateStr: `${prevDate.getFullYear()}-${mm}-${dd}`,
        isCurrentMonth: false,
      });
    }

    const today = new Date();
    const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

    for (let d = 1; d <= totalDays; d++) {
      const mm = String(month + 1).padStart(2, "0");
      const dd = String(d).padStart(2, "0");
      const dateStr = `${year}-${mm}-${dd}`;
      cells.push({
        day: d,
        dateStr,
        isCurrentMonth: true,
        isToday: dateStr === todayStr,
      });
    }

    const remaining = (7 - (cells.length % 7)) % 7;
    for (let n = 1; n <= remaining; n++) {
      const nextDate = new Date(year, month + 1, n);
      const mm = String(nextDate.getMonth() + 1).padStart(2, "0");
      const dd = String(n).padStart(2, "0");
      cells.push({
        day: n,
        dateStr: `${nextDate.getFullYear()}-${mm}-${dd}`,
        isCurrentMonth: false,
      });
    }
    return cells;
  }, [viewDate]);

  const formattedSelected = useMemo(() => {
    if (!selectedDate) return "No date selected";
    try {
      const parts = String(selectedDate).split("-");
      if (parts.length === 3) {
        const dateObj = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
        return dateObj.toLocaleDateString("en-US", {
          weekday: "short",
          month: "short",
          day: "numeric",
          year: "numeric",
        });
      }
      return selectedDate;
    } catch {
      return selectedDate;
    }
  }, [selectedDate]);

  const daysRemainingText = useMemo(() => {
    if (!selectedDate) return null;
    try {
      const parts = String(selectedDate).split("-");
      if (parts.length === 3) {
        const target = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const diffMs = target.getTime() - today.getTime();
        const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
        if (diffDays < 0) return `${Math.abs(diffDays)}d ago`;
        if (diffDays === 0) return "Today";
        if (diffDays === 1) return "Tomorrow";
        return `${diffDays}d left`;
      }
      return null;
    } catch {
      return null;
    }
  }, [selectedDate]);

  const handlePrev = (e?: SyntheticEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setViewDate((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
  };
  const handleNext = (e?: SyntheticEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setViewDate((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
  };
  const handleToday = (e?: SyntheticEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    const today = new Date();
    setViewDate(new Date(today.getFullYear(), today.getMonth(), 1));
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    onSelectDate(`${today.getFullYear()}-${mm}-${dd}`);
  };

  const setPreset = (days: number) => {
    const target = new Date();
    target.setDate(target.getDate() + days);
    const mm = String(target.getMonth() + 1).padStart(2, "0");
    const dd = String(target.getDate()).padStart(2, "0");
    const dateStr = `${target.getFullYear()}-${mm}-${dd}`;
    onSelectDate(dateStr);
    setViewDate(new Date(target.getFullYear(), target.getMonth(), 1));
  };

  const setEndOfYear = () => {
    const now = new Date();
    const dateStr = `${now.getFullYear()}-12-31`;
    onSelectDate(dateStr);
    setViewDate(new Date(now.getFullYear(), 11, 1));
  };

  return (
    <div
      className={`rounded-2xl p-3.5 space-y-3 ${
        isLight
          ? "bg-slate-50 border border-slate-200 shadow-xs"
          : "bg-dash-surface/80 border border-dash-border shadow-inner"
      }`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Calendar
            className={`w-4 h-4 ${isLight ? "text-sky-600" : "text-sky-400"}`}
          />
          <span
            className={`text-xs font-bold tracking-wide ${
              isLight ? "text-slate-900" : "text-dash-text-primary"
            }`}
          >
            {monthNames[viewDate.getMonth()]} {viewDate.getFullYear()}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={handleToday}
            className={`px-2 py-0.5 rounded-lg text-[10px] font-semibold border transition cursor-pointer ${
              isLight
                ? "text-slate-600 hover:text-slate-900 hover:bg-slate-200 border-slate-200"
                : "text-dash-text-muted hover:text-dash-text-primary hover:bg-dash-card border-dash-border/70"
            }`}
          >
            Today
          </button>
          <button
            type="button"
            onClick={handlePrev}
            className={`w-7 h-7 rounded-lg border flex items-center justify-center transition cursor-pointer ${
              isLight
                ? "bg-white hover:bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900"
                : "bg-dash-card hover:bg-dash-card-hover border-dash-border text-dash-text-muted hover:text-dash-text-primary"
            }`}
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            className={`w-7 h-7 rounded-lg border flex items-center justify-center transition cursor-pointer ${
              isLight
                ? "bg-white hover:bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900"
                : "bg-dash-card hover:bg-dash-card-hover border-dash-border text-dash-text-muted hover:text-dash-text-primary"
            }`}
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center">
        {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day, idx) => (
          <span
            key={day}
            className={`text-[10px] font-bold py-0.5 ${
              idx === 5 || idx === 6
                ? isLight
                  ? "text-rose-500 font-semibold"
                  : "text-rose-400/80"
                : isLight
                ? "text-slate-400"
                : "text-dash-text-muted"
            }`}
          >
            {day}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1 text-center">
        {grid.map((cell, idx) => {
          const isSelected = selectedDate === cell.dateStr;
          return (
            <button
              key={`${cell.dateStr}-${idx}`}
              type="button"
              onClick={() => {
                onSelectDate(cell.dateStr);
                if (!cell.isCurrentMonth) {
                  const [y, m] = cell.dateStr.split("-").map(Number);
                  setViewDate(new Date(y, m - 1, 1));
                }
              }}
              className={`h-8 rounded-xl text-xs font-semibold flex flex-col items-center justify-center relative transition cursor-pointer select-none ${
                isSelected
                  ? "bg-gradient-to-r from-blue-600 to-sky-500 text-white font-black shadow-md shadow-sky-500/30 scale-105 z-10 ring-2 ring-sky-400/50"
                  : cell.isCurrentMonth
                  ? cell.isToday
                    ? isLight
                      ? "bg-sky-100 text-sky-700 border border-sky-300 font-bold"
                      : "bg-sky-500/15 text-sky-400 border border-sky-500/30 hover:bg-sky-500/25 font-bold"
                    : isLight
                    ? "text-slate-800 hover:bg-white hover:text-sky-600 hover:shadow-xs"
                    : "text-dash-text-primary hover:bg-dash-card hover:text-sky-400"
                  : isLight
                  ? "text-slate-300 hover:text-slate-500 hover:bg-slate-100"
                  : "text-dash-text-muted/40 hover:text-dash-text-muted hover:bg-dash-card/40"
              }`}
            >
              <span>{cell.day}</span>
              {cell.isToday && !isSelected && (
                <span
                  className={`w-1 h-1 rounded-full absolute bottom-1 ${
                    isLight ? "bg-sky-600" : "bg-sky-400"
                  }`}
                />
              )}
            </button>
          );
        })}
      </div>

      <div
        className={`pt-2.5 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
          isLight ? "border-slate-200" : "border-dash-border/70"
        }`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={`text-[11px] font-bold truncate ${
              isLight ? "text-sky-700" : "text-sky-400"
            }`}
          >
            {formattedSelected}
          </span>
          {daysRemainingText && (
            <span
              className={`text-[10px] px-2 py-0.5 rounded-full font-mono shrink-0 border ${
                isLight
                  ? "bg-sky-50 border-sky-200 text-sky-700 font-semibold"
                  : "bg-sky-500/10 border-sky-500/20 text-sky-300"
              }`}
            >
              {daysRemainingText}
            </span>
          )}
        </div>
        <div className="flex items-center gap-1.5 flex-wrap">
          {[
            { label: "+7D", days: 7 },
            { label: "+30D", days: 30 },
            { label: "+90D", days: 90 },
          ].map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => setPreset(p.days)}
              className={`px-2 py-1 rounded-lg border text-[10px] font-bold transition cursor-pointer ${
                isLight
                  ? "bg-white hover:bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900"
                  : "bg-dash-card hover:bg-dash-card-hover border-dash-border text-dash-text-muted hover:text-dash-text-primary"
              }`}
            >
              {p.label}
            </button>
          ))}
          <button
            type="button"
            onClick={setEndOfYear}
            className={`px-2 py-1 rounded-lg border text-[10px] font-bold transition cursor-pointer ${
              isLight
                ? "bg-white hover:bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900"
                : "bg-dash-card hover:bg-dash-card-hover border-dash-border text-dash-text-muted hover:text-dash-text-primary"
            }`}
          >
            Year End
          </button>
        </div>
      </div>
    </div>
  );
}

export default function DangerZoneTab() {
  const {
    promotedProducts,
    coupons,
    deletePromotedProduct,
    toggleProductPromotionStatus,
    deleteCoupon,
    updateCoupon,
    updateCouponExpiry,
    requestCustomCoupon,
    addPromotedProduct,
    copyToClipboard,
    storeProducts,
    isDangerZoneUnlocked,
    unlockDangerZone,
    navigateTo,
    activeRoute,
    theme,
  } = useAffiliate();

  const isLight = theme === "light";

  const isDangerPage =
    activeRoute?.split("?")[0]?.replace(/\/$/, "") ===
    "/affiliate-program/danger-zone";

  // Active Danger Tab: "products" | "coupons"
  const [activeTab, setActiveTab] = useState("products");

  // Search filter
  const [searchQuery, setSearchQuery] = useState("");

  // Confirm delete modal state (single item deletion only)
  const [confirmModal, setConfirmModal] = useState<ConfirmModalState>({
    isOpen: false,
    scope: "product",
    item: null,
  });

  // Edit Coupon Modal State
  const [editCouponModal, setEditCouponModal] = useState<EditCouponState>({
    isOpen: false,
    coupon: null,
    code: "",
    discountType: "percentage",
    discountValue: "10",
    minOrderAmount: "",
    maxDiscount: "",
    description: "",
    status: "Active",
    expiresAt: "2026-12-31",
    hasExpiry: true,
  });

  // Request / Create Custom Coupon Modal State
  const [showRequestCouponModal, setShowRequestCouponModal] = useState(false);
  const [reqCode, setReqCode] = useState("");
  const [reqDiscountType, setReqDiscountType] = useState<DiscountType>("percentage");
  const [reqDiscountValue, setReqDiscountValue] = useState("10");
  const [reqMinOrder, setReqMinOrder] = useState("");
  const [reqMaxDiscount, setReqMaxDiscount] = useState("");
  const [reqDesc, setReqDesc] = useState("");
  const [reqExpiresAt, setReqExpiresAt] = useState("2026-12-31");
  const [reqHasExpiry, setReqHasExpiry] = useState(true);
  const [createModalLoading, setCreateModalLoading] = useState(false);

  // Add Product to Tracking Modal State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [productSearchQuery, setProductSearchQuery] = useState("");
  const [justAddedProduct, setJustAddedProduct] = useState<AffiliatePromotedProduct | null>(null);
  const [copiedModalLink, setCopiedModalLink] = useState(false);
  const productSearchInputRef = useRef<HTMLInputElement>(null);

  // Focus search input when Add Product modal opens
  useEffect(() => {
    if (isAddModalOpen) {
      setTimeout(() => {
        if (productSearchInputRef.current) productSearchInputRef.current.focus();
      }, 100);
    }
  }, [isAddModalOpen]);

  // Handle ESC key to close Add Product modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isAddModalOpen) {
        setIsAddModalOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isAddModalOpen]);

  // Product search through our same-origin /api/search route, falling back to the
  // demo catalog when the store search is unavailable.
  const productSearch = useProductSearch(productSearchQuery);
  const trimmedProductQuery = productSearchQuery.trim();
  const isSearchingProduct = productSearch.isLoading;
  const hasSearchedProduct = Boolean(trimmedProductQuery) && !productSearch.isLoading;
  const productSearchResults: PromoterResult[] = useMemo(() => {
    if (!trimmedProductQuery) return [];
    if (!productSearch.error) return productSearch.results.map(fromSearchProduct);
    const q = trimmedProductQuery.toLowerCase();
    return storeProducts
      .filter((p) => [p.name, p.slug, p.category, p.brand].some((v) => v.toLowerCase().includes(q)))
      .map(fromStoreProduct);
  }, [trimmedProductQuery, productSearch.results, productSearch.error, storeProducts]);

  const handleAddFromSearch = (product: PromoterResult) => {
    const added = addPromotedProduct(product);
    if (added) {
      setJustAddedProduct(added);
    }
  };

  // Filtered lists
  const filteredProducts = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return promotedProducts || [];
    return (promotedProducts || []).filter(
      (p) =>
        p.productName?.toLowerCase().includes(q) ||
        p.productSlug?.toLowerCase().includes(q) ||
        p.brand?.toLowerCase().includes(q) ||
        p.category?.toLowerCase().includes(q)
    );
  }, [promotedProducts, searchQuery]);

  const filteredCoupons = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return coupons || [];
    return (coupons || []).filter(
      (c) =>
        c.code?.toLowerCase().includes(q) ||
        c.description?.toLowerCase().includes(q)
    );
  }, [coupons, searchQuery]);

  // Open single delete confirmation
  const handleOpenDeleteSingleProduct = (product: AffiliatePromotedProduct) => {
    setConfirmModal({
      isOpen: true,
      scope: "product",
      item: product,
    });
  };

  const handleOpenDeleteSingleCoupon = (coupon: AffiliateCoupon) => {
    setConfirmModal({
      isOpen: true,
      scope: "coupon",
      item: coupon,
    });
  };

  // Execute confirmed deletion (one by one only)
  const handleConfirmDelete = () => {
    if (confirmModal.item) {
      if (confirmModal.scope === "product") deletePromotedProduct(confirmModal.item.id);
      else deleteCoupon(confirmModal.item.id);
    }
    setConfirmModal({
      isOpen: false,
      scope: "product",
      item: null,
    });
  };

  // Edit Coupon Modal Open
  const handleOpenEditCouponModal = (coupon: AffiliateCoupon) => {
    let inferredType: DiscountType = coupon.discountType;
    let inferredVal = coupon.discountValue;
    if (!inferredType) {
      if (typeof coupon.discount === "string" && coupon.discount.includes("%")) {
        inferredType = "percentage";
        inferredVal = parseInt(coupon.discount.replace(/[^0-9.]/g, ""), 10) || 10;
      } else if (typeof coupon.discount === "string" && coupon.discount.includes("৳")) {
        inferredType = "flat";
        inferredVal = parseInt(coupon.discount.replace(/[^0-9.]/g, ""), 10) || 100;
      } else {
        inferredType = "percentage";
        inferredVal = 10;
      }
    }

    setEditCouponModal({
      isOpen: true,
      coupon,
      code: coupon.code || "",
      discountType: inferredType,
      discountValue: String(inferredVal ?? 10),
      minOrderAmount:
        coupon.minOrderAmount != null && coupon.minOrderAmount !== 0
          ? String(coupon.minOrderAmount)
          : "",
      maxDiscount:
        coupon.maxDiscount != null ? String(coupon.maxDiscount) : "",
      description: coupon.description || "",
      status: coupon.status || "Active",
      expiresAt: coupon.expiresAt || new Date().toISOString().split("T")[0],
      hasExpiry: Boolean(coupon.expiresAt),
    });
  };

  // Save Edit Coupon
  const handleSaveEditCoupon = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editCouponModal.coupon || !editCouponModal.code.trim()) return;

    const parsedVal = Number(editCouponModal.discountValue) || 10;
    const updates: Partial<AffiliateCoupon> = {
      code: editCouponModal.code.trim().toUpperCase(),
      discountType: editCouponModal.discountType,
      discountValue: parsedVal,
      discount:
        editCouponModal.discountType === "percentage"
          ? `${parsedVal}%`
          : `৳${parsedVal}`,
      minOrderAmount:
        editCouponModal.minOrderAmount !== ""
          ? Number(editCouponModal.minOrderAmount)
          : 0,
      maxDiscount:
        editCouponModal.maxDiscount !== ""
          ? Number(editCouponModal.maxDiscount)
          : null,
      description:
        editCouponModal.description.trim() ||
        `${parsedVal}${editCouponModal.discountType === "percentage" ? "%" : "৳"} affiliate discount code`,
      status: editCouponModal.status,
      expiresAt: editCouponModal.hasExpiry ? editCouponModal.expiresAt : null,
    };

    if (updateCoupon) {
      updateCoupon(editCouponModal.coupon.id, updates);
    } else if (updateCouponExpiry) {
      updateCouponExpiry(editCouponModal.coupon.id, updates);
    }

    setEditCouponModal({
      isOpen: false,
      coupon: null,
      code: "",
      discountType: "percentage",
      discountValue: "10",
      minOrderAmount: "",
      maxDiscount: "",
      description: "",
      status: "Active",
      expiresAt: "2026-12-31",
      hasExpiry: true,
    });
  };

  // Create / Request Custom Coupon Submit
  const handleCreateCouponSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!reqCode.trim()) return;
    setCreateModalLoading(true);
    try {
      const parsedVal = Number(reqDiscountValue) || 10;
      await requestCustomCoupon({
        code: reqCode.trim().toUpperCase(),
        discountType: reqDiscountType,
        discountValue: parsedVal,
        minOrderAmount: reqMinOrder !== "" ? Number(reqMinOrder) : 0,
        maxDiscount: reqMaxDiscount !== "" ? Number(reqMaxDiscount) : null,
        description:
          reqDesc.trim() ||
          `${parsedVal}${reqDiscountType === "percentage" ? "%" : "৳"} custom affiliate discount code`,
        expiresAt: reqHasExpiry ? reqExpiresAt : null,
      });
      setShowRequestCouponModal(false);
      setReqCode("");
      setReqDesc("");
      setReqMinOrder("");
      setReqMaxDiscount("");
    } finally {
      setCreateModalLoading(false);
    }
  };

  const getProductImage = (p: { productImage?: string; image?: string; product_image?: string; thumbnail?: string } | null) => {
    return (
      p?.productImage ||
      p?.image ||
      p?.product_image ||
      p?.thumbnail ||
      "/about-section-features/affiliate.webp"
    );
  };

  return (
    <div className="space-y-6 animate-in fade-in-50 duration-200">
      {/* ─── Direct URL Entry / Gatekeeper Confirmation Modal ─── */}
      {!isDangerZoneUnlocked && isDangerPage && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-150">
          <div
            className={`relative w-full max-w-md rounded-3xl p-6 shadow-2xl space-y-4 text-left border ${
              isLight
                ? "bg-white border-rose-200 shadow-[0_25px_50px_rgba(0,0,0,0.15)]"
                : "bg-dash-card border-rose-500/40"
            }`}
          >
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-rose-600 to-red-500 text-white flex items-center justify-center mx-auto shadow-lg shadow-rose-900/40">
              <ShieldAlert className="w-6 h-6" />
            </div>

            <div className="text-center">
              <h3
                className={`text-lg font-black ${
                  isLight ? "text-slate-900" : "text-dash-text-primary"
                }`}
              >
                Enter Danger Zone?
              </h3>
              <p
                className={`text-xs mt-2 leading-relaxed ${
                  isLight ? "text-slate-600" : "text-rose-600 dark:text-rose-200/80"
                }`}
              >
                You are entering the high-risk management portal. Actions here can permanently delete tracking links, deactivate promo coupons, and purge promotional records.
              </p>
            </div>

            <div
              className={`p-3 rounded-2xl border text-[11px] flex items-start gap-2 ${
                isLight
                  ? "bg-rose-50 border-rose-200 text-rose-800"
                  : "bg-rose-500/10 border-rose-500/20 text-rose-600 dark:text-rose-300"
              }`}
            >
              <AlertTriangle className="w-4 h-4 shrink-0 text-rose-500 mt-0.5" />
              <span>
                <strong>Caution:</strong> Destructive operations inside cannot be reversed. Proceed only if you intend to modify or delete affiliate assets.
              </span>
            </div>

            <div className="flex items-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => {
                  if (typeof window !== "undefined" && window.history.length > 1) {
                    window.history.back();
                  } else {
                    navigateTo("/affiliate-program");
                  }
                }}
                className={`flex-1 py-2.5 rounded-xl border text-xs font-semibold transition cursor-pointer text-center ${
                  isLight
                    ? "bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-700"
                    : "bg-dash-surface hover:bg-dash-card-hover border-dash-border text-dash-text-muted hover:text-dash-text-primary"
                }`}
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={unlockDangerZone}
                className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white text-xs font-bold transition cursor-pointer shadow-lg shadow-rose-900/30 text-center"
              >
                Enter Danger Zone
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ─── GitHub-Inspired Danger Header ─── */}
      <div
        className={`rounded-3xl border p-6 relative overflow-hidden transition-all ${
          isLight
            ? "bg-rose-50/70 border-rose-200 shadow-xs"
            : "bg-rose-500/10 dark:bg-rose-950/25 border-rose-500/30 dark:border-rose-500/40 shadow-xl"
        }`}
      >
        <div
          className={`absolute right-0 top-0 w-80 h-80 rounded-full blur-3xl pointer-events-none ${
            isLight ? "bg-rose-200/40" : "bg-rose-500/10"
          }`}
        />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-rose-600 to-red-500 text-white flex items-center justify-center flex-shrink-0 shadow-lg shadow-rose-900/40">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2.5">
                <h1
                  className={`text-2xl sm:text-3xl font-black tracking-tight ${
                    isLight ? "text-rose-950" : "text-rose-950 dark:text-white"
                  }`}
                >
                  Danger Zone
                </h1>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border uppercase tracking-wider ${
                    isLight
                      ? "bg-rose-100 text-rose-800 border-rose-200"
                      : "bg-rose-500/15 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300 border-rose-500/30"
                  }`}
                >
                  Critical Controls
                </span>
              </div>
              <p
                className={`text-xs sm:text-sm mt-1 max-w-2xl leading-relaxed ${
                  isLight
                    ? "text-rose-900/80"
                    : "text-rose-800/80 dark:text-rose-200/80"
                }`}
              >
                Sensitive actions for affiliate tracking and marketing assets.
                Actions performed here directly terminate link redirections, deactivate coupon codes, or purge promotional records.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-start md:self-auto">
            <Link
              href="/affiliate-program/products"
              className={`px-3.5 py-2 rounded-xl border text-xs font-semibold transition ${
                isLight
                  ? "bg-white hover:bg-rose-50 border-rose-200 text-slate-700 hover:text-slate-900 shadow-xs"
                  : "bg-dash-surface/80 hover:bg-dash-card-hover border-dash-border text-dash-text-muted hover:text-dash-text-primary"
              }`}
            >
              Back to Products
            </Link>
            <Link
              href="/affiliate-program/coupons"
              className={`px-3.5 py-2 rounded-xl border text-xs font-semibold transition ${
                isLight
                  ? "bg-white hover:bg-rose-50 border-rose-200 text-slate-700 hover:text-slate-900 shadow-xs"
                  : "bg-dash-surface/80 hover:bg-dash-card-hover border-dash-border text-dash-text-muted hover:text-dash-text-primary"
              }`}
            >
              Back to Coupons
            </Link>
          </div>
        </div>

        {/* Tab Switcher & Search Bar */}
        <div
          className={`mt-6 pt-5 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10 ${
            isLight ? "border-rose-200" : "border-rose-500/20"
          }`}
        >
          {/* Tabs */}
          <div
            className={`flex items-center gap-2 p-1.5 rounded-2xl border ${
              isLight
                ? "bg-rose-100/80 border-rose-200"
                : "bg-rose-100/70 dark:bg-black/40 border-rose-500/30"
            }`}
          >
            <button
              type="button"
              onClick={() => {
                setActiveTab("products");
                setSearchQuery("");
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer ${
                activeTab === "products"
                  ? "bg-gradient-to-r from-rose-600 to-red-600 text-white shadow-md shadow-rose-900/30"
                  : isLight
                  ? "text-rose-900 hover:text-black font-semibold"
                  : "text-rose-700 dark:text-rose-200/70 hover:text-rose-950 dark:hover:text-white"
              }`}
            >
              <Package className="w-4 h-4" />
              <span>Promoted Products</span>
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-mono ${
                  isLight
                    ? "bg-white text-rose-900 shadow-xs"
                    : "bg-rose-200/80 dark:bg-black/30 text-rose-900 dark:text-white"
                }`}
              >
                {promotedProducts.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveTab("coupons");
                setSearchQuery("");
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer ${
                activeTab === "coupons"
                  ? "bg-gradient-to-r from-rose-600 to-red-600 text-white shadow-md shadow-rose-900/30"
                  : isLight
                  ? "text-rose-900 hover:text-black font-semibold"
                  : "text-rose-700 dark:text-rose-200/70 hover:text-rose-950 dark:hover:text-white"
              }`}
            >
              <Tag className="w-4 h-4" />
              <span>Promo Coupons</span>
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-mono ${
                  isLight
                    ? "bg-white text-rose-900 shadow-xs"
                    : "bg-rose-200/80 dark:bg-black/30 text-rose-900 dark:text-white"
                }`}
              >
                {coupons.length}
              </span>
            </button>
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:w-72">
            <Search
              className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${
                isLight ? "text-rose-400" : "text-rose-500 dark:text-rose-300/60"
              }`}
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                activeTab === "products"
                  ? "Search products in danger mode..."
                  : "Search coupon codes..."
              }
              className={`w-full rounded-xl pl-9 pr-8 py-2 text-xs transition focus:outline-none ${
                isLight
                  ? "bg-white border border-rose-300 text-rose-950 placeholder:text-rose-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20 shadow-xs"
                  : "bg-dash-card border border-rose-300 dark:border-rose-500/30 focus:border-rose-400 text-rose-900 dark:text-rose-100 placeholder:text-rose-400 dark:placeholder:text-rose-300/50"
              }`}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className={`absolute right-2.5 top-1/2 -translate-y-1/2 ${
                  isLight
                    ? "text-rose-400 hover:text-rose-700"
                    : "text-rose-500 dark:text-rose-300/60 hover:text-rose-700 dark:hover:text-white"
                }`}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ─── TAB 1: PROMOTED PRODUCTS DANGER CONTROLS ─── */}
      {activeTab === "products" && (
        <div className="space-y-4">
          {/* Action Bar: Title + Add Product to Tracking */}
          <div
            className={`rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border transition-colors ${
              isLight
                ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
                : "bg-dash-card border-dash-border shadow-xs"
            }`}
          >
            <div className="flex items-center gap-3">
              <span
                className={`text-xs font-bold ${
                  isLight ? "text-slate-900" : "text-dash-text-primary"
                }`}
              >
                Promoted Products ({filteredProducts.length})
              </span>
            </div>

            <div className="flex items-center gap-2 self-end sm:self-auto">
              <button
                type="button"
                onClick={() => {
                  setProductSearchQuery("");
                  setJustAddedProduct(null);
                  setIsAddModalOpen(true);
                }}
                className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 text-white text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-md"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Product to Tracking</span>
              </button>
            </div>
          </div>

          {/* Products List (GitHub Danger Cards) */}
          {filteredProducts.length === 0 ? (
            <div
              className={`p-12 text-center rounded-3xl border space-y-3 ${
                isLight
                  ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
                  : "bg-dash-card border-dash-border"
              }`}
            >
              <Package className="w-10 h-10 text-dash-text-muted mx-auto opacity-50" />
              <div>
                <p
                  className={`text-sm font-bold ${
                    isLight ? "text-slate-900" : "text-dash-text-primary"
                  }`}
                >
                  No promoted products found
                </p>
                <p
                  className={`text-xs mt-1 ${
                    isLight ? "text-slate-500" : "text-dash-text-muted"
                  }`}
                >
                  {searchQuery
                    ? "Try searching with different keywords."
                    : "Your promoted products list is currently empty."}
                </p>
              </div>
              {!searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setProductSearchQuery("");
                    setJustAddedProduct(null);
                    setIsAddModalOpen(true);
                  }}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 text-white text-xs font-bold transition inline-flex items-center gap-1.5 cursor-pointer shadow-md mt-2"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Your First Product</span>
                </button>
              )}
            </div>
          ) : (
            <div className="space-y-3">
              {filteredProducts.map((product) => {
                const isRunning = product.status === "Running";
                const imageUrl = getProductImage(product);

                return (
                  <div
                    key={product.id}
                    className={`rounded-2xl border transition-all p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                      isLight
                        ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:border-slate-300"
                        : "bg-dash-card border-dash-border hover:border-dash-border-focus"
                    }`}
                  >
                    {/* Left: Product Details */}
                    <div className="flex items-start gap-3 min-w-0 flex-1">
                      <div
                        className={`w-12 h-12 rounded-xl p-1 flex items-center justify-center flex-shrink-0 overflow-hidden border ${
                          isLight
                            ? "bg-slate-50 border-slate-200"
                            : "bg-dash-surface border-dash-border"
                        }`}
                      >
                        {imageUrl ? (
                          <Image
                            src={imageUrl}
                            alt={product.productName}
                            width={44}
                            height={44}
                            unoptimized
                            className="w-full h-full object-contain"
                          />
                        ) : (
                          <Package className="w-5 h-5 text-dash-text-muted" />
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <Link
                            href={`/affiliate-program/products/${product.id}`}
                            className={`font-bold text-sm transition truncate ${
                              isLight
                                ? "text-slate-900 hover:text-sky-600"
                                : "text-dash-text-primary hover:text-sky-400"
                            }`}
                          >
                            {product.productName}
                          </Link>
                        </div>

                        <div
                          className={`flex flex-wrap items-center gap-2 mt-1 text-[11px] ${
                            isLight ? "text-slate-500" : "text-dash-text-muted"
                          }`}
                        >
                          <span
                            className={`font-mono font-bold ${
                              isLight ? "text-sky-700" : "text-sky-400"
                            }`}
                          >
                            ৳{Number(product.price || 0).toLocaleString()}
                          </span>
                          {product.category && (
                            <>
                              <span>•</span>
                              <span>{product.category}</span>
                            </>
                          )}
                          <span>•</span>
                          <span>Added: {product.addedDate || "Recently"}</span>
                          {product.status === "Closed" && product.closedDate && (
                            <>
                              <span>•</span>
                              <span className="text-amber-500 font-medium">
                                Closed on: {product.closedDate}
                              </span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Right: Tracking ON/OFF Switch + Delete Action */}
                    <div
                      className={`flex items-center justify-between md:justify-end gap-3 pt-3 md:pt-0 border-t md:border-t-0 flex-shrink-0 ${
                        isLight ? "border-slate-100" : "border-dash-border-subtle"
                      }`}
                    >
                      {/* Tracking ON/OFF Option */}
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => toggleProductPromotionStatus(product.id)}
                          className={`px-3 py-1.5 rounded-xl border text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-xs ${
                            isRunning
                              ? isLight
                                ? "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100"
                                : "bg-emerald-500/15 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/25"
                              : isLight
                              ? "bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200"
                              : "bg-slate-500/15 text-slate-400 border-slate-500/30 hover:bg-slate-500/25"
                          }`}
                          title={
                            isRunning
                              ? "Tracking is ON. Click to turn OFF."
                              : "Tracking is OFF. Click to turn ON."
                          }
                        >
                          <Power className="w-3.5 h-3.5" />
                          <span>{isRunning ? "Tracking: ON" : "Tracking: OFF"}</span>
                        </button>
                      </div>

                      {/* Single Product Delete Option */}
                      <button
                        type="button"
                        onClick={() => handleOpenDeleteSingleProduct(product)}
                        className={`px-3.5 py-1.5 rounded-xl border text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                          isLight
                            ? "bg-rose-50 hover:bg-rose-100 text-rose-600 border-rose-200"
                            : "bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 hover:border-rose-500/60"
                        }`}
                        title="Delete product from tracking"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ─── TAB 2: PROMO COUPONS DANGER CONTROLS ─── */}
      {activeTab === "coupons" && (
        <div className="space-y-4">
          {/* Action Bar */}
          <div
            className={`rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border transition-colors ${
              isLight
                ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
                : "bg-dash-card border-dash-border shadow-xs"
            }`}
          >
            <div className="flex items-center gap-3">
              <span
                className={`text-xs font-bold ${
                  isLight ? "text-slate-900" : "text-dash-text-primary"
                }`}
              >
                Promo Coupons ({filteredCoupons.length})
              </span>
            </div>

            <div className="flex items-center gap-2 self-end sm:self-auto flex-wrap">
              {/* Request Custom Coupon */}
              <button
                type="button"
                onClick={() => setShowRequestCouponModal(true)}
                className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 text-white text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-md"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Request Custom Coupon</span>
              </button>
            </div>
          </div>

          {/* Coupons List (GitHub Danger Cards) */}
          {filteredCoupons.length === 0 ? (
            <div
              className={`p-12 text-center rounded-3xl border space-y-3 ${
                isLight
                  ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
                  : "bg-dash-card border-dash-border"
              }`}
            >
              <Tag className="w-10 h-10 text-dash-text-muted mx-auto opacity-50" />
              <div>
                <p
                  className={`text-sm font-bold ${
                    isLight ? "text-slate-900" : "text-dash-text-primary"
                  }`}
                >
                  No coupons found
                </p>
                <p
                  className={`text-xs mt-1 ${
                    isLight ? "text-slate-500" : "text-dash-text-muted"
                  }`}
                >
                  {searchQuery
                    ? "Try searching with different keywords."
                    : "No promo coupons are registered."}
                </p>
              </div>
              {!searchQuery && (
                <button
                  type="button"
                  onClick={() => setShowRequestCouponModal(true)}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 text-white text-xs font-bold transition inline-flex items-center gap-1.5 cursor-pointer shadow-md mt-2"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Request Your First Coupon</span>
                </button>
              )}
            </div>
          ) : (
            <div className="space-y-3">
              {filteredCoupons.map((coupon) => {
                const isActive = coupon.status === "Active";
                const hasExpiry = Boolean(coupon.expiresAt);

                return (
                  <div
                    key={coupon.id}
                    className={`rounded-2xl border transition-all p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                      isLight
                        ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:border-slate-300"
                        : "bg-dash-card border-dash-border hover:border-dash-border-focus"
                    }`}
                  >
                    {/* Left: Coupon Info */}
                    <div className="flex items-start gap-3 min-w-0 flex-1">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span
                            className={`text-xs font-mono font-black px-3 py-1 rounded-xl border tracking-wider ${
                              isLight
                                ? "bg-sky-50 text-sky-700 border-sky-200"
                                : "text-sky-400 bg-sky-500/10 border-sky-500/20"
                            }`}
                          >
                            {coupon.code}
                          </span>

                          <span
                            className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full border ${
                              isActive
                                ? isLight
                                  ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                  : "bg-emerald-500/15 text-emerald-400 border-emerald-500/30"
                                : isLight
                                ? "bg-slate-100 text-slate-600 border-slate-200"
                                : "bg-slate-500/15 text-slate-400 border-slate-500/30"
                            }`}
                          >
                            {coupon.status}
                          </span>

                          <span
                            className={`text-xs font-bold ${
                              isLight ? "text-slate-900" : "text-dash-text-primary"
                            }`}
                          >
                            {coupon.discount ||
                              (coupon.discountType === "percentage"
                                ? `${coupon.discountValue}%`
                                : `৳${coupon.discountValue}`)}{" "}
                            Discount
                          </span>
                        </div>

                        <p
                          className={`text-xs mt-1 truncate max-w-xl ${
                            isLight ? "text-slate-600" : "text-dash-text-muted"
                          }`}
                        >
                          {coupon.description}
                        </p>

                        <div
                          className={`flex flex-wrap items-center gap-2 mt-1.5 text-[11px] ${
                            isLight ? "text-slate-500" : "text-dash-text-muted"
                          }`}
                        >
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3 text-inherit" />
                            <span>
                              {hasExpiry
                                ? `Expires: ${coupon.expiresAt}`
                                : "No Expiration Date"}
                            </span>
                          </span>
                          <span>•</span>
                          <span>Uses: {coupon.usesCount || 0}</span>
                          <span>•</span>
                          <span>
                            Sales: ৳{(coupon.totalSalesGenerated || 0).toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Right: Expiry Date Active Option + Delete */}
                    <div
                      className={`flex items-center justify-between md:justify-end gap-3 pt-3 md:pt-0 border-t md:border-t-0 flex-shrink-0 ${
                        isLight ? "border-slate-100" : "border-dash-border-subtle"
                      }`}
                    >
                      {/* Edit Coupon Button */}
                      <button
                        type="button"
                        onClick={() => handleOpenEditCouponModal(coupon)}
                        className={`px-3.5 py-1.5 rounded-xl border text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-xs ${
                          isLight
                            ? "bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-700 hover:text-slate-900"
                            : "bg-dash-surface hover:bg-dash-card-hover border border-dash-border hover:border-dash-border-focus text-dash-text-secondary hover:text-dash-text-primary"
                        }`}
                        title="Edit coupon settings, discount & expiry"
                      >
                        <Edit3
                          className={`w-3.5 h-3.5 ${
                            isLight ? "text-sky-600" : "text-sky-400"
                          }`}
                        />
                        <span>Edit Coupon</span>
                      </button>

                      {/* Single Coupon Delete Option */}
                      <button
                        type="button"
                        onClick={() => handleOpenDeleteSingleCoupon(coupon)}
                        className={`px-3.5 py-1.5 rounded-xl border text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                          isLight
                            ? "bg-rose-50 hover:bg-rose-100 text-rose-600 border-rose-200"
                            : "bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 hover:border-rose-500/60"
                        }`}
                        title="Delete coupon"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ─── GITHUB DANGER ZONE CONFIRMATION MODAL (Single Deletion Only) ─── */}
      {confirmModal.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-150">
          <div
            className={`relative w-full max-w-md rounded-3xl p-6 shadow-2xl space-y-4 border ${
              isLight
                ? "bg-white border-rose-200 shadow-[0_20px_50px_rgba(0,0,0,0.15)]"
                : "bg-dash-card border-rose-500/40"
            }`}
          >
            <div
              className={`w-12 h-12 rounded-2xl flex items-center justify-center mx-auto border ${
                isLight
                  ? "bg-rose-50 text-rose-600 border-rose-200"
                  : "bg-rose-500/15 text-rose-400 border-rose-500/30"
              }`}
            >
              <Trash2 className="w-6 h-6" />
            </div>

            <div className="text-center">
              <h3
                className={`text-lg font-black ${
                  isLight ? "text-slate-900" : "text-dash-text-primary"
                }`}
              >
                Confirm Destruction
              </h3>
              <p
                className={`text-xs mt-2 leading-relaxed ${
                  isLight ? "text-slate-600" : "text-dash-text-muted"
                }`}
              >
                {confirmModal.scope === "product"
                  ? `Are you sure you want to permanently delete "${(confirmModal.item as AffiliatePromotedProduct | null)?.productName}"? Its referral redirect link will be terminated.`
                  : `Are you sure you want to permanently delete the coupon code "${(confirmModal.item as AffiliateCoupon | null)?.code}"? Customers will no longer receive discounts with this code.`}
              </p>
            </div>

            <div
              className={`p-3 rounded-2xl border text-[11px] flex items-start gap-2 ${
                isLight
                  ? "bg-rose-50 border-rose-200 text-rose-800"
                  : "bg-rose-500/10 border-rose-500/20 text-rose-600 dark:text-rose-300"
              }`}
            >
              <AlertTriangle className="w-4 h-4 shrink-0 text-rose-500 mt-0.5" />
              <span>
                <strong>Warning:</strong> This action is permanent and cannot be undone.
              </span>
            </div>

            <div className="flex items-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={() =>
                  setConfirmModal({
                    isOpen: false,
                    scope: "product",
                    item: null,
                  })
                }
                className={`flex-1 py-2.5 rounded-xl border text-xs font-semibold transition cursor-pointer ${
                  isLight
                    ? "bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-700"
                    : "bg-dash-surface hover:bg-dash-card-hover border border-dash-border text-dash-text-muted hover:text-dash-text-primary"
                }`}
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleConfirmDelete}
                className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white text-xs font-bold transition cursor-pointer shadow-lg shadow-rose-900/30"
              >
                Delete Now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ─── EDIT PROMO COUPON MODAL ─── */}
      {editCouponModal.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-150">
          <div
            className={`relative w-full max-w-lg rounded-3xl p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto border ${
              isLight
                ? "bg-white border-slate-200 shadow-[0_20px_50px_rgba(0,0,0,0.15)]"
                : "bg-dash-card border-dash-border"
            }`}
          >
            <div
              className={`flex items-center justify-between border-b pb-3 ${
                isLight ? "border-slate-100" : "border-dash-border"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <div
                  className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                    isLight ? "bg-sky-50 text-sky-600" : "bg-sky-500/15 text-sky-400"
                  }`}
                >
                  <Edit3 className="w-4 h-4" />
                </div>
                <div>
                  <h3
                    className={`text-sm font-bold ${
                      isLight ? "text-slate-900" : "text-dash-text-primary"
                    }`}
                  >
                    Edit Promo Coupon
                  </h3>
                  <p
                    className={`text-[11px] font-mono font-bold ${
                      isLight ? "text-sky-700" : "text-sky-400"
                    }`}
                  >
                    {editCouponModal.coupon?.code}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  setEditCouponModal((prev) => ({ ...prev, isOpen: false }))
                }
                className={`p-1 cursor-pointer transition ${
                  isLight
                    ? "text-slate-400 hover:text-slate-700"
                    : "text-dash-text-muted hover:text-dash-text-primary"
                }`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveEditCoupon} className="space-y-3.5 text-xs">
              {/* Coupon Code */}
              <div>
                <label
                  className={`block font-semibold mb-1 ${
                    isLight ? "text-slate-700" : "text-dash-text-secondary"
                  }`}
                >
                  Coupon Code
                </label>
                <input
                  type="text"
                  required
                  value={editCouponModal.code}
                  onChange={(e) =>
                    setEditCouponModal((prev) => ({
                      ...prev,
                      code: e.target.value.toUpperCase(),
                    }))
                  }
                  placeholder="e.g. TEKZO-SPECIAL20"
                  className={`w-full px-3.5 py-2.5 rounded-xl border font-mono uppercase transition ${
                    isLight
                      ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                      : "bg-dash-surface border-dash-border text-dash-text-primary focus:outline-none focus:border-sky-500"
                  }`}
                />
              </div>

              {/* Status Toggle */}
              <div>
                <label
                  className={`block font-semibold mb-1 ${
                    isLight ? "text-slate-700" : "text-dash-text-secondary"
                  }`}
                >
                  Coupon Status
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setEditCouponModal((prev) => ({ ...prev, status: "Active" }))
                    }
                    className={`py-2 px-3 rounded-xl border text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
                      editCouponModal.status === "Active"
                        ? isLight
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                          : "bg-emerald-500/15 text-emerald-400 border-emerald-500/40"
                        : isLight
                        ? "bg-slate-50 text-slate-500 border-slate-200 hover:bg-slate-100"
                        : "bg-dash-surface text-dash-text-muted border-dash-border"
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        isLight ? "bg-emerald-600" : "bg-emerald-400"
                      }`}
                    />
                    <span>Active</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setEditCouponModal((prev) => ({ ...prev, status: "Expired" }))
                    }
                    className={`py-2 px-3 rounded-xl border text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
                      editCouponModal.status === "Expired"
                        ? isLight
                          ? "bg-slate-100 text-slate-700 border-slate-200"
                          : "bg-slate-500/20 text-slate-300 border-slate-500/40"
                        : isLight
                        ? "bg-slate-50 text-slate-500 border-slate-200 hover:bg-slate-100"
                        : "bg-dash-surface text-dash-text-muted border-dash-border"
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        isLight ? "bg-slate-400" : "bg-slate-400"
                      }`}
                    />
                    <span>Expired</span>
                  </button>
                </div>
              </div>

              {/* Discount Type & Value */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <DiscountTypeDropdown
                  value={editCouponModal.discountType}
                  onChange={(val: DiscountType) =>
                    setEditCouponModal((prev) => ({ ...prev, discountType: val }))
                  }
                />

                <div>
                  <label
                    className={`block font-semibold mb-1 ${
                      isLight ? "text-slate-700" : "text-dash-text-secondary"
                    }`}
                  >
                    Value {editCouponModal.discountType === "percentage" ? "(%)" : "(৳)"}
                  </label>
                  <div className="relative">
                    <span
                      className={`absolute left-3 top-1/2 -translate-y-1/2 font-bold text-xs pointer-events-none select-none ${
                        isLight ? "text-slate-400" : "text-dash-text-muted"
                      }`}
                    >
                      {editCouponModal.discountType === "percentage" ? "%" : "৳"}
                    </span>
                    <input
                      type="number"
                      required
                      value={editCouponModal.discountValue}
                      onChange={(e) =>
                        setEditCouponModal((prev) => ({
                          ...prev,
                          discountValue: e.target.value,
                        }))
                      }
                      placeholder={
                        editCouponModal.discountType === "percentage" ? "10" : "500"
                      }
                      className={`w-full pl-7 pr-3.5 py-2.5 rounded-xl border transition [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none ${
                        isLight
                          ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                          : "bg-dash-surface border-dash-border text-dash-text-primary focus:outline-none focus:border-sky-500"
                      }`}
                    />
                  </div>
                </div>
              </div>

              {/* Min Order & Max Discount */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label
                      className={`block font-semibold ${
                        isLight ? "text-slate-700" : "text-dash-text-secondary"
                      }`}
                    >
                      Min Order Amount (৳)
                    </label>
                    <span
                      className={`text-[10px] ${
                        isLight ? "text-slate-400" : "text-dash-text-muted"
                      }`}
                    >
                      Optional
                    </span>
                  </div>
                  <div className="relative">
                    <span
                      className={`absolute left-3 top-1/2 -translate-y-1/2 font-bold text-xs pointer-events-none select-none ${
                        isLight ? "text-slate-400" : "text-dash-text-muted"
                      }`}
                    >
                      ৳
                    </span>
                    <input
                      type="number"
                      value={editCouponModal.minOrderAmount}
                      onChange={(e) =>
                        setEditCouponModal((prev) => ({
                          ...prev,
                          minOrderAmount: e.target.value,
                        }))
                      }
                      placeholder="e.g. 2500"
                      className={`w-full pl-7 pr-3.5 py-2.5 rounded-xl border transition [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none ${
                        isLight
                          ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                          : "bg-dash-surface border-dash-border text-dash-text-primary focus:outline-none focus:border-sky-500"
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label
                      className={`block font-semibold ${
                        isLight ? "text-slate-700" : "text-dash-text-secondary"
                      }`}
                    >
                      Max Discount Cap (৳)
                    </label>
                    <span
                      className={`text-[10px] ${
                        isLight ? "text-slate-400" : "text-dash-text-muted"
                      }`}
                    >
                      Optional
                    </span>
                  </div>
                  <div className="relative">
                    <span
                      className={`absolute left-3 top-1/2 -translate-y-1/2 font-bold text-xs pointer-events-none select-none ${
                        isLight ? "text-slate-400" : "text-dash-text-muted"
                      }`}
                    >
                      ৳
                    </span>
                    <input
                      type="number"
                      value={editCouponModal.maxDiscount}
                      onChange={(e) =>
                        setEditCouponModal((prev) => ({
                          ...prev,
                          maxDiscount: e.target.value,
                        }))
                      }
                      placeholder="e.g. 1500"
                      className={`w-full pl-7 pr-3.5 py-2.5 rounded-xl border transition [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none ${
                        isLight
                          ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                          : "bg-dash-surface border-dash-border text-dash-text-primary focus:outline-none focus:border-sky-500"
                      }`}
                    />
                  </div>
                </div>
              </div>

              {/* Campaign Description */}
              <div>
                <label
                  className={`block font-semibold mb-1 ${
                    isLight ? "text-slate-700" : "text-dash-text-secondary"
                  }`}
                >
                  Campaign Description
                </label>
                <textarea
                  rows={2}
                  value={editCouponModal.description}
                  onChange={(e) =>
                    setEditCouponModal((prev) => ({
                      ...prev,
                      description: e.target.value,
                    }))
                  }
                  placeholder="e.g. Special community promotion for followers"
                  className={`w-full px-3.5 py-2 rounded-xl border resize-none transition ${
                    isLight
                      ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                      : "bg-dash-surface border-dash-border text-dash-text-primary focus:outline-none focus:border-sky-500"
                  }`}
                />
              </div>

              {/* Expiry Date with CalendarPicker */}
              <div
                className={`pt-2 border-t space-y-2.5 ${
                  isLight ? "border-slate-100" : "border-dash-border"
                }`}
              >
                <div className="flex items-center justify-between">
                  <label
                    className={`flex items-center gap-2 cursor-pointer select-none font-semibold ${
                      isLight ? "text-slate-700" : "text-dash-text-secondary"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={editCouponModal.hasExpiry}
                      onChange={(e) =>
                        setEditCouponModal((prev) => ({
                          ...prev,
                          hasExpiry: e.target.checked,
                        }))
                      }
                      className="w-4 h-4 rounded text-sky-600 bg-dash-surface border-dash-border cursor-pointer accent-sky-500"
                    />
                    <span>Activate Specific Expiry Date</span>
                  </label>

                  {editCouponModal.hasExpiry && (
                    <span
                      className={`text-[11px] font-mono font-bold ${
                        isLight ? "text-sky-700" : "text-sky-400"
                      }`}
                    >
                      {editCouponModal.expiresAt || "Select date"}
                    </span>
                  )}
                </div>

                {editCouponModal.hasExpiry && (
                  <CalendarPicker
                    selectedDate={editCouponModal.expiresAt}
                    onSelectDate={(d: string) =>
                      setEditCouponModal((prev) => ({ ...prev, expiresAt: d }))
                    }
                  />
                )}
              </div>

              <div
                className={`pt-3 flex items-center justify-end gap-2 border-t ${
                  isLight ? "border-slate-100" : "border-dash-border"
                }`}
              >
                <button
                  type="button"
                  onClick={() =>
                    setEditCouponModal((prev) => ({ ...prev, isOpen: false }))
                  }
                  className={`px-4 py-2 rounded-xl border transition cursor-pointer ${
                    isLight
                      ? "bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-700"
                      : "border-dash-border text-dash-text-muted hover:text-dash-text-primary"
                  }`}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 text-white font-bold transition flex items-center gap-1.5 cursor-pointer shadow-md"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Save Changes</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ─── CREATE / REQUEST CUSTOM COUPON MODAL ─── */}
      {showRequestCouponModal && (
        <div className={`fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in duration-150 ${
          isLight ? "bg-slate-900/40" : "bg-black/75"
        }`}>
          <div className={`relative w-full max-w-lg rounded-3xl border p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto ${
            isLight ? "bg-white border-slate-200" : "bg-dash-card border-dash-border"
          }`}>
            <div className={`flex items-center justify-between border-b pb-3 ${
              isLight ? "border-slate-100" : "border-dash-border"
            }`}>
              <div className="flex items-center gap-2.5">
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                  isLight ? "bg-sky-50 text-sky-600" : "bg-sky-500/15 text-sky-400"
                }`}>
                  <Tag className="w-4 h-4" />
                </div>
                <div>
                  <h3 className={`text-sm font-bold ${
                    isLight ? "text-slate-900" : "text-dash-text-primary"
                  }`}>
                    Request Custom Coupon
                  </h3>
                  <p className={`text-[11px] ${
                    isLight ? "text-slate-500" : "text-dash-text-muted"
                  }`}>
                    Propose a custom coupon code with active discount & expiry rules
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowRequestCouponModal(false)}
                className={`p-1 cursor-pointer transition ${
                  isLight ? "text-slate-400 hover:text-slate-700" : "text-dash-text-muted hover:text-dash-text-primary"
                }`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateCouponSubmit} className="space-y-3.5 text-xs">
              <div>
                <label className={`block font-semibold mb-1 ${
                  isLight ? "text-slate-700" : "text-dash-text-secondary"
                }`}>
                  Proposed Coupon Code
                </label>
                <input
                  type="text"
                  required
                  value={reqCode}
                  onChange={(e) => setReqCode(e.target.value.toUpperCase())}
                  placeholder="e.g. TEKZO-SPECIAL20"
                  className={`w-full px-3.5 py-2.5 rounded-xl border font-mono uppercase focus:outline-none transition ${
                    isLight
                      ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-sky-500"
                      : "bg-dash-surface border-dash-border text-dash-text-primary focus:border-sky-500"
                  }`}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <DiscountTypeDropdown
                  value={reqDiscountType}
                  onChange={setReqDiscountType}
                />

                {/* Discount Value */}
                <div>
                  <label className={`block font-semibold mb-1 ${
                    isLight ? "text-slate-700" : "text-dash-text-secondary"
                  }`}>
                    Value {reqDiscountType === "percentage" ? "(%)" : "(৳)"}
                  </label>
                  <div className="relative">
                    <span className={`absolute left-3 top-1/2 -translate-y-1/2 font-bold text-xs pointer-events-none select-none ${
                      isLight ? "text-slate-400" : "text-dash-text-muted"
                    }`}>
                      {reqDiscountType === "percentage" ? "%" : "৳"}
                    </span>
                    <input
                      type="number"
                      required
                      value={reqDiscountValue}
                      onChange={(e) => setReqDiscountValue(e.target.value)}
                      placeholder={reqDiscountType === "percentage" ? "10" : "500"}
                      className={`w-full pl-7 pr-3.5 py-2.5 rounded-xl border focus:outline-none transition [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none ${
                        isLight
                          ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-sky-500"
                          : "bg-dash-surface border-dash-border text-dash-text-primary focus:border-sky-500"
                      }`}
                    />
                  </div>
                </div>
              </div>

              {/* Min Order & Max Discount Inputs - No hover arrows, no restrictions, completely optional */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className={`block font-semibold ${
                      isLight ? "text-slate-700" : "text-dash-text-secondary"
                    }`}>
                      Min Order Amount (৳)
                    </label>
                    <span className={`text-[10px] ${
                      isLight ? "text-slate-400" : "text-dash-text-muted"
                    }`}>Optional</span>
                  </div>
                  <div className="relative">
                    <span className={`absolute left-3 top-1/2 -translate-y-1/2 font-bold text-xs pointer-events-none select-none ${
                      isLight ? "text-slate-400" : "text-dash-text-muted"
                    }`}>
                      ৳
                    </span>
                    <input
                      type="number"
                      value={reqMinOrder}
                      onChange={(e) => setReqMinOrder(e.target.value)}
                      placeholder="e.g. 2500"
                      className={`w-full pl-7 pr-3.5 py-2.5 rounded-xl border focus:outline-none transition [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none ${
                        isLight
                          ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-sky-500"
                          : "bg-dash-surface border-dash-border text-dash-text-primary focus:border-sky-500"
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className={`block font-semibold ${
                      isLight ? "text-slate-700" : "text-dash-text-secondary"
                    }`}>
                      Max Discount Cap (৳)
                    </label>
                    <span className={`text-[10px] ${
                      isLight ? "text-slate-400" : "text-dash-text-muted"
                    }`}>Optional</span>
                  </div>
                  <div className="relative">
                    <span className={`absolute left-3 top-1/2 -translate-y-1/2 font-bold text-xs pointer-events-none select-none ${
                      isLight ? "text-slate-400" : "text-dash-text-muted"
                    }`}>
                      ৳
                    </span>
                    <input
                      type="number"
                      value={reqMaxDiscount}
                      onChange={(e) => setReqMaxDiscount(e.target.value)}
                      placeholder="e.g. 1500"
                      className={`w-full pl-7 pr-3.5 py-2.5 rounded-xl border focus:outline-none transition [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none ${
                        isLight
                          ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-sky-500"
                          : "bg-dash-surface border-dash-border text-dash-text-primary focus:border-sky-500"
                      }`}
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className={`block font-semibold mb-1 ${
                  isLight ? "text-slate-700" : "text-dash-text-secondary"
                }`}>
                  Campaign Description
                </label>
                <textarea
                  rows={2}
                  value={reqDesc}
                  onChange={(e) => setReqDesc(e.target.value)}
                  placeholder="e.g. Special community promotion for followers"
                  className={`w-full px-3.5 py-2 rounded-xl border focus:outline-none resize-none transition ${
                    isLight
                      ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-sky-500"
                      : "bg-dash-surface border-dash-border text-dash-text-primary focus:border-sky-500"
                  }`}
                />
              </div>

              {/* Easy-Access Premium UI Calendar for Expiry Date Set */}
              <div className={`pt-2 border-t space-y-2.5 ${
                isLight ? "border-slate-100" : "border-dash-border"
              }`}>
                <div className="flex items-center justify-between">
                  <label className={`flex items-center gap-2 cursor-pointer select-none font-semibold ${
                    isLight ? "text-slate-700" : "text-dash-text-secondary"
                  }`}>
                    <input
                      type="checkbox"
                      checked={reqHasExpiry}
                      onChange={(e) => setReqHasExpiry(e.target.checked)}
                      className={`w-4 h-4 rounded cursor-pointer accent-sky-500 ${
                        isLight ? "border-slate-300" : "bg-dash-surface border-dash-border"
                      }`}
                    />
                    <span>Activate Specific Expiry Date</span>
                  </label>

                  {reqHasExpiry && (
                    <span className={`text-[11px] font-mono font-bold ${
                      isLight ? "text-sky-600" : "text-sky-400"
                    }`}>
                      {reqExpiresAt || "Select date"}
                    </span>
                  )}
                </div>

                {reqHasExpiry && (
                  <CalendarPicker
                    selectedDate={reqExpiresAt}
                    onSelectDate={setReqExpiresAt}
                  />
                )}
              </div>

              <div className={`pt-3 flex items-center justify-end gap-2 border-t ${
                isLight ? "border-slate-100" : "border-dash-border"
              }`}>
                <button
                  type="button"
                  onClick={() => setShowRequestCouponModal(false)}
                  className={`px-4 py-2 rounded-xl border transition cursor-pointer ${
                    isLight
                      ? "bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-700"
                      : "border-dash-border text-dash-text-muted hover:text-dash-text-primary"
                  }`}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={createModalLoading}
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 text-white font-bold transition flex items-center gap-1.5 cursor-pointer shadow-md disabled:opacity-50"
                >
                  {createModalLoading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>Submit & Activate</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ─── ADD PRODUCT TO TRACKING MODAL ─── */}
      {isAddModalOpen && (
        <div className={`fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 backdrop-blur-sm animate-in fade-in-50 duration-200 ${
          isLight ? "bg-slate-900/40" : "bg-black/75"
        }`}>
          <div className={`relative w-full max-w-2xl rounded-3xl border overflow-hidden flex flex-col max-h-[90vh] ${
            isLight ? "bg-white border-slate-200 shadow-2xl" : "bg-dash-card border-dash-border shadow-2xl"
          }`}>
            {/* Modal Header */}
            <div className={`flex items-center justify-between px-6 py-5 border-b ${
              isLight ? "border-slate-100 bg-slate-50/70" : "border-dash-border bg-dash-surface/50"
            }`}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-sky-500 to-blue-600 text-white flex items-center justify-center shadow-md">
                  <Package className="w-5 h-5" />
                </div>
                <div>
                  <h3 className={`font-bold text-lg ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                    Add Product to Tracking
                  </h3>
                  <p className={`text-xs ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                    Search store products and generate your tracked affiliate link. Products already running cannot be added again.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className={`w-8 h-8 rounded-full border flex items-center justify-center transition cursor-pointer ${
                  isLight
                    ? "bg-slate-100 border-slate-200 text-slate-500 hover:text-slate-900 hover:bg-slate-200"
                    : "bg-dash-surface border-dash-border hover:bg-dash-card-hover text-dash-text-muted hover:text-dash-text-primary"
                }`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-4 overflow-y-auto flex-1">
              {/* Product Added Success Confirmation banner */}
              {justAddedProduct && (
                <div className={`p-4 rounded-2xl border space-y-3 animate-in fade-in-50 ${
                  isLight ? "bg-emerald-50 border-emerald-200" : "bg-emerald-500/10 border-emerald-500/30"
                }`}>
                  <div className="flex items-start justify-between gap-3">
                    <div className={`flex items-center gap-2 font-bold text-xs sm:text-sm ${
                      isLight ? "text-emerald-700" : "text-emerald-400"
                    }`}>
                      <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                      <span>Product added to your promotions list!</span>
                    </div>
                    <Link
                      href={`/affiliate-program/products/${justAddedProduct.id}`}
                      className={`text-xs font-bold inline-flex items-center gap-1 hover:underline ${
                        isLight ? "text-sky-600 hover:text-sky-700" : "text-sky-400"
                      }`}
                    >
                      <span>View Analytics</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>

                  {/* Quick Copy Link Bar */}
                  <div className={`flex flex-col sm:flex-row items-stretch sm:items-center gap-2 pt-2 border-t ${
                    isLight ? "border-emerald-200" : "border-emerald-500/20"
                  }`}>
                    <div className={`flex-1 border rounded-xl px-3 py-2 text-xs font-mono truncate select-all ${
                      isLight ? "bg-white border-slate-200 text-slate-700" : "bg-dash-surface/80 border-dash-border text-dash-text-secondary"
                    }`}>
                      {justAddedProduct.shortUrl ||
                        `https://www.tekzo.com.bd/go/${justAddedProduct.productSlug}`}
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        const url =
                          justAddedProduct.shortUrl ||
                          `https://www.tekzo.com.bd/go/${justAddedProduct.productSlug}`;
                        const ok = await copyToClipboard(
                          url,
                          "Product Affiliate Link"
                        );
                        if (ok) {
                          setCopiedModalLink(true);
                          setTimeout(() => setCopiedModalLink(false), 2000);
                        }
                      }}
                      className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer flex-shrink-0"
                    >
                      {copiedModalLink ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Link</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {/* Search Bar Input */}
              <div className="relative">
                <Search className={`w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 ${
                  isLight ? "text-slate-400" : "text-dash-text-muted"
                }`} />
                <input
                  ref={productSearchInputRef}
                  type="text"
                  value={productSearchQuery}
                  onChange={(e) => setProductSearchQuery(e.target.value)}
                  placeholder="Type product name or brand (e.g., Sony, Keychron, Anker, DJI)..."
                  className={`w-full rounded-2xl pl-11 pr-10 py-3 text-sm border focus:outline-none transition ${
                    isLight
                      ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                      : "bg-dash-surface border-dash-border focus:border-sky-500 text-dash-text-primary placeholder:text-dash-text-muted shadow-inner"
                  }`}
                />
                {isSearchingProduct ? (
                  <div className="absolute right-3.5 top-1/2 -translate-y-1/2">
                    <Loader2 className="w-4 h-4 text-sky-400 animate-spin" />
                  </div>
                ) : productSearchQuery ? (
                  <button
                    onClick={() => setProductSearchQuery("")}
                    className={`absolute right-3.5 top-1/2 -translate-y-1/2 transition ${
                      isLight ? "text-slate-400 hover:text-slate-700" : "text-dash-text-muted hover:text-dash-text-primary"
                    }`}
                  >
                    <X className="w-4 h-4" />
                  </button>
                ) : null}
              </div>

              {/* Search Results List */}
              <div className="space-y-2 max-h-[360px] overflow-y-auto pr-1">
                {productSearchResults.length > 0 ? (
                  productSearchResults.map((product) => {
                    const slug = product.slug || `product-${product.id}`;
                    const name =
                      product.product_name || product.name || "Store Product";
                    const price = product.final_price || product.price || 0;
                    const regularPrice =
                      product.regular_price;
                    const hasDiscount = regularPrice && regularPrice > price;
                    const imageUrl = getProductImage(product);

                    // Check if already actively running in tracking
                    const isRunning = (promotedProducts || []).some(
                      (p) =>
                        (p.productSlug?.toLowerCase() === slug.toLowerCase() ||
                          String(p.productId) === String(product.id)) &&
                        p.status === "Running"
                    );

                    return (
                      <div
                        key={product.id || slug}
                        className={`flex flex-col sm:flex-row sm:items-center justify-between p-3.5 rounded-2xl border transition gap-3 ${
                          isLight
                            ? "bg-slate-50/80 hover:bg-slate-100/90 border-slate-200"
                            : "bg-dash-surface/60 hover:bg-dash-surface border-dash-border hover:border-dash-border-focus"
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0 flex-1">
                          <div className={`w-12 h-12 rounded-xl border p-1 flex items-center justify-center flex-shrink-0 overflow-hidden ${
                            isLight ? "bg-white border-slate-200" : "bg-dash-card border-dash-border"
                          }`}>
                            {imageUrl ? (
                              <Image
                                src={imageUrl}
                                alt={name}
                                width={44}
                                height={44}
                                unoptimized
                                className="w-full h-full object-contain"
                              />
                            ) : (
                              <Package className={`w-5 h-5 ${isLight ? "text-slate-400" : "text-dash-text-muted"}`} />
                            )}
                          </div>
                          <div className="min-w-0 flex-1">
                            <h4 className={`font-bold text-xs sm:text-sm truncate ${
                              isLight ? "text-slate-900" : "text-dash-text-primary"
                            }`}>
                              {name}
                            </h4>
                            <div className={`flex flex-wrap items-center gap-2 mt-0.5 text-[11px] ${
                              isLight ? "text-slate-500" : "text-dash-text-muted"
                            }`}>
                              <span className={`font-mono font-bold ${isLight ? "text-sky-600" : "text-sky-400"}`}>
                                ৳{Number(price).toLocaleString()}
                              </span>
                              {hasDiscount && (
                                <span className={`line-through text-[10px] ${
                                  isLight ? "text-slate-400" : "text-dash-text-muted"
                                }`}>
                                  ৳{Number(regularPrice).toLocaleString()}
                                </span>
                              )}
                              {product.category && (
                                <>
                                  <span>•</span>
                                  <span>{product.category}</span>
                                </>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Action: Already Running or Add to Tracking */}
                        <div className="flex items-center justify-end flex-shrink-0">
                          {isRunning ? (
                            <span className={`px-3 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1 ${
                              isLight
                                ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                : "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                            }`}>
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>Running</span>
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => handleAddFromSearch(product)}
                              className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white text-xs font-bold shadow-sm transition flex items-center gap-1.5 cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                              <span>Add to Tracking</span>
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })
                ) : hasSearchedProduct && !isSearchingProduct ? (
                  <div className={`py-8 text-center text-xs space-y-1 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                    <div className={`w-8 h-8 rounded-full border flex items-center justify-center mx-auto mb-2 ${
                      isLight ? "bg-slate-100 border-slate-200 text-slate-500" : "bg-dash-surface border-dash-border text-dash-text-muted"
                    }`}>
                      <AlertCircle className="w-4 h-4" />
                    </div>
                    <p className={`font-semibold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                      No products found for &ldquo;{productSearchQuery}&rdquo;
                    </p>
                    <p className={`text-[11px] ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                      Try searching with other keywords or brand names.
                    </p>
                  </div>
                ) : (
                  <div className={`py-10 text-center text-xs space-y-2 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                    <Package className={`w-8 h-8 mx-auto opacity-40 ${isLight ? "text-slate-400" : "text-dash-text-muted"}`} />
                    <p>
                      Type a product keyword above to search through all live products in the Tekzo catalog.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Modal Footer */}
            <div className={`px-6 py-4 border-t flex items-center justify-between ${
              isLight ? "border-slate-100 bg-slate-50/70" : "border-dash-border bg-dash-surface/50"
            }`}>
              <span className={`text-xs ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                Each product receives an exclusive tracking link with 30-day cookie attribution.
              </span>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer border ${
                  isLight
                    ? "bg-white border-slate-200 hover:bg-slate-100 text-slate-700"
                    : "bg-dash-card border-dash-border hover:bg-dash-card-hover text-dash-text-secondary hover:text-dash-text-primary"
                }`}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
