import { useRouter } from "next/navigation";
import { useAffiliate } from "@/context/AffiliateContext";
import { useState, useRef, useMemo, useEffect } from "react";
import type { AffiliateSearchResult } from "@/types/props/affiliate";
import {
  MAX_PER_GROUP,
  PAGES,
} from "@/data/Affiliate/AffiliateSearch/affiliateSearch.data";
import { TAB_TO_ROUTE, AFFILIATE_BASE } from "@/data/Affiliate/routes.data";
import type { UseAffiliateSearchParams } from "@/types/hooks/Affiliate/AffiliateSearch/useAffiliateSearch.types";
import { formatNumber } from "@/lib/formatNumber";

export function useAffiliateSearch({ open }: UseAffiliateSearchParams) {
  const router = useRouter();
  const { orders, coupons, links, promotedProducts, transactions, isLight } = useAffiliate();
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo<AffiliateSearchResult[]>(() => {
    const q = query.trim().toLowerCase();
    const has = (...values: (string | number | null | undefined)[]) =>
      values.some((v) => String(v ?? "").toLowerCase().includes(q));
    const take = (list: AffiliateSearchResult[]) => list.slice(0, MAX_PER_GROUP);

    const pages = PAGES.filter((p) => !q || has(p.label)).map<AffiliateSearchResult>((p) => ({
      key: `page-${p.tab}`,
      kind: "page",
      title: p.label,
      subtitle: "Go to page",
      href: TAB_TO_ROUTE[p.tab] ?? AFFILIATE_BASE,
    }));
    if (!q) return pages;

    return [
      ...take(pages),
      ...take(
        orders
          .filter((o) => has(o.id, o.customerName, o.product, o.referralSource, o.customerCity))
          .map((o) => ({
            key: `order-${o.id}`,
            kind: "order" as const,
            title: o.product,
            subtitle: `${o.id} · ${o.customerName} · ${o.status}`,
            href: TAB_TO_ROUTE.orders,
          })),
      ),
      ...take(
        coupons
          .filter((c) => has(c.code, c.description))
          .map((c) => ({
            key: `coupon-${c.id}`,
            kind: "coupon" as const,
            title: c.code,
            subtitle: c.description,
            href: TAB_TO_ROUTE.coupons,
          })),
      ),
      ...take(
        links
          .filter((l) => has(l.title, l.linkCode, l.campaignName, l.targetProductName))
          .map((l) => ({
            key: `link-${l.id}`,
            kind: "link" as const,
            title: l.title,
            subtitle: `/go/${l.linkCode} · ${l.status}`,
            href: `${TAB_TO_ROUTE.tracking}/${encodeURIComponent(l.id)}`,
          })),
      ),
      ...take(
        promotedProducts
          .filter((p) => has(p.productName, p.brand, p.category, p.productSlug))
          .map((p) => ({
            key: `product-${p.id}`,
            kind: "product" as const,
            title: p.productName,
            subtitle: `${p.brand} · ${p.status}`,
            href: `${TAB_TO_ROUTE.products}/${encodeURIComponent(p.id)}`,
          })),
      ),
      ...take(
        transactions
          .filter((t) => has(t.id, t.type, t.description, t.referenceId))
          .map((t) => ({
            key: `txn-${t.id}`,
            kind: "transaction" as const,
            title: t.description,
            subtitle: `${t.id} · ${t.type} · ৳${formatNumber(t.amount)}`,
            href: TAB_TO_ROUTE.transactions,
          })),
      ),
    ];
  }, [query, orders, coupons, links, promotedProducts, transactions]);

  // Focus the box each time the palette opens.
  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  return { setQuery, setCursor, router, cursor, results, isLight, inputRef, query };
}
