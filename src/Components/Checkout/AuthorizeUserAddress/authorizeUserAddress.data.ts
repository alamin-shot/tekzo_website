import type { AddressType } from "@/types/address";
import { type LucideIcon, Home, Briefcase, MapPin } from "lucide-react";

// ─── type → icon / tab name ─────────────────────────────────────────────────
export const TYPE_ICONS: Record<AddressType, LucideIcon> = {
  home: Home,
  office: Briefcase,
  other: MapPin,
};

export const TYPE_NAMES: Record<AddressType, string> = { home: "Home", office: "Office", other: "Other" };

export const TYPE_ORDER: AddressType[] = ["home", "office", "other"];
