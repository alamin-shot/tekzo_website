import type { PageItem } from "@/types/props/catalog";

interface PageNumbersListProps {
  pageNumbers: PageItem[];
  handlePageClick: (page: PageItem) => void;
  loading: boolean;
  currentPage: number;
}

export default function PageNumbersList({ pageNumbers, handlePageClick, loading, currentPage }: PageNumbersListProps) {
  return (
    <div className="flex items-center gap-1">
      {pageNumbers.map((page, index) => (
        <button
          key={index}
          onClick={() => handlePageClick(page)}
          disabled={page === "..." || loading}
          className={`
              w-10 h-10 rounded-lg font-medium text-sm transition-all
              ${
                page === currentPage
                  ? "bg-secondary text-white"
                  : page === "..."
                    ? "cursor-default text-gray-400"
                    : "border border-gray-200 text-gray-600 hover:bg-gray-50"
              }
              ${loading && page !== "..." ? "opacity-50 cursor-not-allowed" : ""}
            `}
          aria-label={`Go to page ${page}`}
          aria-current={page === currentPage ? "page" : undefined}
        >
          {page}
        </button>
      ))}
    </div>
  );
}
