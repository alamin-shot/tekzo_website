import { FileText, ShoppingBag, Ticket, Link2, Package, Receipt } from "lucide-react";

export const PAGES: { label: string; tab: string }[] = [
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

export const ICONS = {
  page: FileText,
  order: ShoppingBag,
  coupon: Ticket,
  link: Link2,
  product: Package,
  transaction: Receipt,
} as const;

export const MAX_PER_GROUP = 5;
