"use client";

import { usePathname, useSearchParams } from "next/navigation";
import type { ShopPaginationProps } from "@/types/props/shop";
import { rec } from "@/lib/json";
import PageNumbersList from "@/Components/Shop/Pagination/PageNumbersList";
import PreviousPage from "@/Components/Shop/Pagination/PreviousPage";
import NextPage from "@/Components/Shop/Pagination/NextPage";

export default function Pagination({ shopProducts, currentPage }: ShopPaginationProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const pagination = rec(shopProducts)?.pagination;

  if (!pagination) return null;

  // Raw API value: pushed and compared (`===`) as-is below; `<=`, `<` and
  // `-` convert it to a number, as `Number()` does.
  const totalPages = rec(pagination)?.last_page;
  const total = Number(totalPages);

  // Nothing to paginate to — showing a lone, clickable "1" here was
  // confusing when every product already fit on a single page.
  if (total <= 1) return null;

  const buildPageUrl = (page: unknown) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", String(page));
    return `${pathname}?${params.toString()}`;
  };

  const getPageNumbers = () => {
    const pages: unknown[] = [];
    const maxVisiblePages = 5;

    if (total <= maxVisiblePages) {
      for (let i = 1; i <= total; i++) pages.push(i);
    } else {
      pages.push(1);

      if (currentPage > 3) pages.push("...");

      const start = Math.max(2, currentPage - 1);
      const end = Math.min(total - 1, currentPage + 1);

      for (let i = start; i <= end; i++) {
        pages.push(i);
      }

      if (currentPage < total - 2) pages.push("...");

      pages.push(totalPages);
    }

    return pages;
  };

  return (
    <nav className="flex items-center justify-center gap-1.5 pt-10 lg:pt-15">
      {/* Previous Button */}
      <PreviousPage currentPage={currentPage} buildPageUrl={buildPageUrl} />

      {/* Page Numbers */}
      <PageNumbersList
        getPageNumbers={getPageNumbers}
        buildPageUrl={buildPageUrl}
        currentPage={currentPage}
      />

      {/* Next Button */}
      <NextPage
        currentPage={currentPage}
        totalPages={totalPages}
        buildPageUrl={buildPageUrl}
      />
    </nav>
  );
}
