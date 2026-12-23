import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { seoPathMap } from "@/data/routes/revalidate/seoPaths.data";
import type { RevalidateHandler } from "@/services/routes/revalidate/route.types";

export const revalidatePageSeo: RevalidateHandler = (slug) => {
  if (!slug) {
    revalidatePath("/", "layout");
    return;
  }
  // Property lookup converts the key with ToString, as String() does
  // (inherited Object.prototype names still resolve, as before).
  const path = seoPathMap[String(slug)];
  if (!path) return NextResponse.json({ message: `Unknown seo page: ${slug}` }, { status: 400 });
  revalidatePath(path);
};
