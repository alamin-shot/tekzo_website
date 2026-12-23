import { ChevronRight } from "lucide-react";
import Link from "next/link";

interface NextPageProps {
  currentPage: number;
  totalPages: unknown;
  buildPageUrl: (page: unknown) => string;
}

export default function NextPage({ currentPage, totalPages, buildPageUrl }: NextPageProps) {
  return (
    <>
      {currentPage === totalPages ? (
        <span
          aria-hidden="true"
          className="w-10 h-10 flex items-center justify-center rounded-[10px] border border-gray-200 bg-white text-gray-300 opacity-30 cursor-not-allowed"
        >
          <ChevronRight size={15} strokeWidth={2} />
        </span>
      ) : (
        <Link
          prefetch={false}
          href={buildPageUrl(currentPage + 1)}
          aria-label="Next page"
          className="w-10 h-10 flex items-center justify-center rounded-[10px] border border-gray-200 bg-white text-gray-400 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-600 transition-all"
        >
          <ChevronRight size={15} strokeWidth={2} />
        </Link>
      )}
    </>
  );
}
