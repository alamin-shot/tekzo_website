import Link from "next/link";
import { keyFrom, nodeOf } from "@/lib/render";

interface PageNumbersListProps {
  getPageNumbers: () => unknown[];
  buildPageUrl: (page: unknown) => string;
  currentPage: number;
}

export default function PageNumbersList({ getPageNumbers, buildPageUrl, currentPage }: PageNumbersListProps) {
  return (
    <div className="flex items-center gap-1.5">
      {getPageNumbers().map((page, index) =>
        page === "..." ? (
          <span
            key={`ellipsis-${index}`}
            className="w-8 h-10 flex items-center justify-center text-gray-300 text-sm tracking-widest"
          >
            ···
          </span>
        ) : (
          <Link
            key={keyFrom(page)}
            prefetch={false}
            href={buildPageUrl(page)}
            className={`w-10 h-10 flex items-center justify-center rounded-[10px] text-sm font-medium transition-all
              ${
                currentPage === page
                  ? "bg-secondary  text-white"
                  : "bg-white border border-gray-200 text-gray-500 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-700"
              }`}
          >
            {nodeOf(page)}
          </Link>
        ),
      )}
    </div>
  );
}
