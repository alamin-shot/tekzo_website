"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { CornerDownLeft, FileText, Link2, Package, Receipt, Search, ShoppingBag, Ticket, X } from "lucide-react";
import { useAffiliate } from "@/context/AffiliateContext";
import { AFFILIATE_BASE, TAB_TO_ROUTE } from "@/lib/affiliate/routes";
import type { AffiliateSearchProps, AffiliateSearchResult } from "@/types/props/affiliate";

const PAGES: { label: string; tab: string }[] = [
  { label: "Dashboard Overview", tab: "overview" },
  { label: "Referred Orders", tab: "orders" },
  { label: "Commission Ledger", tab: "commissions" },
  { label: "Promoted Products", tab: "products" },
  { label: "Promo Coupons", tab: "coupons" },
  { label: "Tracking Links & UTM", tab: "tracking" },
  { label: "Transaction History", tab: "transactions" },
  { label: "Payout Accounts", tab: "payments" },
  { label: "Partner Profile", tab: "profile" },
  { label: "Address Book", tab: "addresses" },
  { label: "Danger Zone", tab: "danger" },
];

const ICONS = {
  page: FileText,
  order: ShoppingBag,
  coupon: Ticket,
  link: Link2,
  product: Package,
  transaction: Receipt,
} as const;

const MAX_PER_GROUP = 5;

/** ⌘K / Ctrl+K command palette over the affiliate portal's data. */
export default function AffiliateSearch({ open, onClose }: AffiliateSearchProps) {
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
            subtitle: `${t.id} · ${t.type} · ৳${t.amount.toLocaleString()}`,
            href: TAB_TO_ROUTE.transactions,
          })),
      ),
    ];
  }, [query, orders, coupons, links, promotedProducts, transactions]);

  // Focus the box each time the palette opens.
  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  if (!open) return null;

  const close = () => {
    setQuery("");
    setCursor(0);
    onClose();
  };
  const go = (result: AffiliateSearchResult | undefined) => {
    if (!result) return;
    close();
    router.push(result.href);
  };
  const active = Math.min(cursor, Math.max(results.length - 1, 0));

  return (
    <div className="fixed inset-0 z-[200] flex items-start justify-center bg-slate-950/50 px-4 pt-[12vh] backdrop-blur-sm" onMouseDown={close}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search the affiliate portal"
        onMouseDown={(e) => e.stopPropagation()}
        className={`w-full max-w-xl overflow-hidden rounded-2xl border shadow-2xl ${
          isLight ? "border-slate-200 bg-white" : "border-dash-border bg-dash-card"
        }`}
      >
        <div className={`flex items-center gap-3 border-b px-4 ${isLight ? "border-slate-100" : "border-dash-border"}`}>
          <Search className={`h-4 w-4 shrink-0 ${isLight ? "text-slate-400" : "text-dash-text-muted"}`} aria-hidden />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setCursor(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "Escape") close();
              else if (e.key === "ArrowDown") {
                e.preventDefault();
                setCursor((c) => Math.min(c + 1, results.length - 1));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setCursor((c) => Math.max(c - 1, 0));
              } else if (e.key === "Enter") go(results[active]);
            }}
            placeholder="Search orders, coupons, links, products…"
            aria-label="Search"
            className={`h-14 flex-1 bg-transparent text-sm outline-none ${
              isLight ? "text-slate-900 placeholder:text-slate-400" : "text-dash-text-primary placeholder:text-dash-text-muted"
            }`}
          />
          <button
            type="button"
            onClick={close}
            aria-label="Close search"
            className={`rounded-lg p-1.5 ${isLight ? "text-slate-400 hover:bg-slate-100" : "text-dash-text-muted hover:bg-white/5"}`}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <ul className="max-h-[55vh] overflow-y-auto p-2" role="listbox" aria-label="Results">
          {results.length === 0 ? (
            <li className={`px-3 py-8 text-center text-sm ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
              No results for &ldquo;{query}&rdquo;
            </li>
          ) : (
            results.map((r, i) => {
              const Icon = ICONS[r.kind];
              const selected = i === active;
              return (
                <li key={r.key} role="option" aria-selected={selected}>
                  <button
                    type="button"
                    onMouseEnter={() => setCursor(i)}
                    onClick={() => go(r)}
                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left ${
                      selected ? (isLight ? "bg-sky-50" : "bg-white/[0.06]") : ""
                    }`}
                  >
                    <span
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg ${
                        isLight ? "bg-slate-100 text-slate-600" : "bg-white/[0.05] text-dash-text-secondary"
                      }`}
                    >
                      <Icon className="h-4 w-4" aria-hidden />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className={`block truncate text-sm font-semibold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>{r.title}</span>
                      <span className={`block truncate text-xs ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>{r.subtitle}</span>
                    </span>
                    {selected ? <CornerDownLeft className={`h-3.5 w-3.5 shrink-0 ${isLight ? "text-slate-400" : "text-dash-text-muted"}`} aria-hidden /> : null}
                  </button>
                </li>
              );
            })
          )}
        </ul>
      </div>
    </div>
  );
}
