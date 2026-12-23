import {
  CATALOG_TAGS,
  INTERNAL_API_TOKEN,
  API_URL,
} from "@/app/api/revalidate/route/route.data";
import { revalidateTag, revalidatePath } from "next/cache";
import { errMessage } from "@/lib/json";

export function revalidateCatalog(): void {
  for (const tag of CATALOG_TAGS) revalidateTag(tag, "max");
  revalidatePath("/");
}

export async function flushApiResponseCache() {
  if (!INTERNAL_API_TOKEN) return;

  try {
    await fetch(`${API_URL}/response-cache`, {
      method: "DELETE",
      headers: { Accept: "application/json", "X-Internal-Token": INTERNAL_API_TOKEN },
      cache: "no-store",
    });
  } catch (err) {
    console.error("API response cache flush failed:", errMessage(err));
  }
}
