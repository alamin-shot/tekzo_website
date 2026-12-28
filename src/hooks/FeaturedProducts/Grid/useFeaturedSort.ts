import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { featuredHrefWith } from "@/helpers/FeaturedProducts/featuredHref.helpers";

/** The order is in the address, so it survives a reload, Back and a shared link. */
export function useFeaturedSort() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const sort = (value: string) => startTransition(() => router.replace(featuredHrefWith(window.location.search, "sort_by", value), { scroll: false }));
  return { sort, isPending };
}
