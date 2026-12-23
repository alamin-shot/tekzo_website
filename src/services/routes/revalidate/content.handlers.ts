import { revalidatePath, revalidateTag } from "next/cache";
import type { RevalidateHandler } from "@/services/routes/revalidate/route.types";

export const contentHandlers: Record<string, RevalidateHandler> = {
  slider: () => {
    revalidateTag("sliders", "max");
    revalidatePath("/");
  },

  settings: () => {
    revalidateTag("settings", "max");
    revalidatePath("contact-us");
    revalidatePath("/", "layout");
  },

  policies: (slug) => {
    revalidateTag("policies", "max");
    if (slug) revalidateTag(`policy-${slug}`, "max");
    revalidatePath("/", "layout");
    if (slug) revalidatePath(`/policy/${slug}`);
  },

  "reel-video": () => {
    revalidateTag("reels-video", "max");
    revalidatePath("/", "layout");
  },

  news: () => {
    revalidateTag("news", "max");
    revalidatePath("/news");
    revalidatePath("/", "layout");
  },

  blog: (slug) => {
    revalidateTag("blogs", "max");
    revalidatePath("/blog");
    if (slug) revalidateTag(`blog-${slug}`, "max");
  },

  faq: () => {
    revalidateTag("faqs", "max");
    revalidatePath("/faq");
  },

  "used-device": (slug) => {
    revalidateTag("used-devices", "max");
    if (slug) revalidateTag(`used-device-${slug}`, "max");
    revalidatePath("/used-device");
    revalidatePath("/marketplace");
    if (slug) revalidatePath(`/used-device/${slug}`);
    if (slug) revalidatePath(`/used-device/product/${slug}`);
  },

  outlet: (slug) => {
    revalidateTag("outlets", "max");
    if (slug) revalidateTag(`outlet-${slug}`, "max");
    revalidatePath("/outlets");
  },

  "popup-dialog": () => {
    revalidateTag("popup-dialogs", "max");
    revalidatePath("/", "layout");
  },

  // ---------- সব একসাথে ----------
  all: () => {
    revalidatePath("/", "layout");
  },
};
