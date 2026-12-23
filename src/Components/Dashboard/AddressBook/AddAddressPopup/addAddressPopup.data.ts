import type { AddressType } from "@/types/address";
import type { AddressForm } from "@/types/props/dashboard";

export const TYPES: { key: AddressType; icon: string; display: string }[] = [
  { key: "office", icon: "💼", display: "OFFICE" },
  { key: "home", icon: "🏠", display: "HOME" },
  { key: "other", icon: "📍", display: "OTHERS" },
];

export const LABEL_MAX = 50;

export const initialForm: AddressForm = {
  district_id: "",
  district_name: "",
  area_id: "",
  area_name: "",
  thana: "",
  postcode: "",
  street: "",
  type: "office",
  label: "",
  forSomeoneElse: false,
  recipient_name: "",
  recipient_phone: "",
};

export const inputCls =
  "w-full border border-slate-200 dark:border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 dark:text-white " +
  "bg-slate-50 dark:bg-white/[0.04] outline-none transition-all duration-150 " +
  "focus:border-emerald-500 focus:bg-white dark:focus:bg-slate-900 focus:ring-2 focus:ring-emerald-500/20 " +
  "placeholder:text-slate-400 dark:placeholder:text-slate-500";
