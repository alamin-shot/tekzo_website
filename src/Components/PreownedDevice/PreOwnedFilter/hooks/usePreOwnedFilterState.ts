import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useTransition } from "react";

export function usePreOwnedFilterState() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  return { isPending, searchParams, pathname, startTransition, router };
}
