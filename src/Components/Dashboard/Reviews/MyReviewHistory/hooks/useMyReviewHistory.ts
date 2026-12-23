import { useState, useEffect } from "react";
import clientFetchAPI from "@/utils/clientFetchAPI";
import { rec, errMessage } from "@/lib/json";

export function useMyReviewHistory() {
  const [reviews, setReviews] = useState<unknown>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<unknown>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState<unknown>(1);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await clientFetchAPI(`/customer/reviews?page=${currentPage}`, "GET");
        setReviews(rec(rec(res)?.data)?.data ?? []);
        setTotalPages(rec(rec(res)?.data)?.last_page ?? 1);
      } catch (err) {
        setError(errMessage(err) || "Failed to load reviews.");
      } finally {
        setLoading(false);
      }
    };
    fetchReviews();
  }, [currentPage]);

  return { loading, reviews, currentPage, totalPages, error, setCurrentPage };
}
