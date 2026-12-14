import { Heart, MapPin, ShoppingCart } from "lucide-react";
import type { ActivityCardProps } from "@/types/props/dashboard";
import NotchedCard from "../ui/NotchedCard";
import { ACCENT_CLASSES, TONE_CLASSES } from "../ui/StatusPill";
import CardActions from "./CardActions";

export default function ActivityCard({ activity }: ActivityCardProps) {
  const rows = [
    { label: "In cart", value: activity.cart, Icon: ShoppingCart, cls: ACCENT_CLASSES },
    { label: "Wishlist", value: activity.wishlist, Icon: Heart, cls: TONE_CLASSES.danger },
  ];

  return (
    <NotchedCard actions={<CardActions href="/dashboard/all-orders" label="All orders" />} className="flex flex-col">
      <h2 className="text-[15px] leading-tight text-dash-text-secondary">My Activity</h2>

      <div className="mt-5 flex items-end justify-between gap-3">
        <div>
          <p className="text-[34px] font-light leading-none tracking-tight">{activity.orders}</p>
          <p className="mt-1.5 text-[11px] text-dash-text-secondary">Total orders</p>
        </div>
        <ul className="space-y-2">
          {rows.map(({ label, value, Icon, cls }) => (
            <li key={label} className="flex items-center gap-2 rounded-full border border-dash-border bg-dash-bg-subtle py-1 pl-1 pr-3">
              <span className={`grid size-7 place-items-center rounded-full ${cls} ${label === "In cart" ? "ov-cart" : label === "Wishlist" ? "ov-heart" : ""}`}>
                <Icon className="size-3.5" strokeWidth={2} aria-hidden />
              </span>
              <span className="text-sm font-semibold">{value}</span>
              <span className="text-[11px] text-dash-text-secondary">{label}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-auto flex items-center gap-2.5 rounded-2xl border border-dash-border bg-dash-bg-subtle px-3 py-2.5 pt-2.5">
        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-slate-900 text-white dark:bg-white dark:text-slate-900">
          <MapPin className="size-3.5" aria-hidden />
        </span>
        <div className="min-w-0">
          <p className="text-[10px] capitalize text-dash-text-secondary">
            {activity.shipTo ? `Ships to${activity.shipTo.label ? ` · ${activity.shipTo.label}` : ""}` : "Shipping address"}
          </p>
          <p className="truncate text-xs font-semibold">{activity.shipTo?.line ?? "Add a default address"}</p>
        </div>
      </div>
    </NotchedCard>
  );
}
