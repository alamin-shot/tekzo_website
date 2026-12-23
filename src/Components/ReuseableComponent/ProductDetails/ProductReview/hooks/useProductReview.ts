import { rec, filterList, fieldsOf, spreadList, toDateInput, valuesOf } from "@/lib/json";
import { useState } from "react";
import { timeOf } from "@/Components/ReuseableComponent/ProductDetails/ProductReview/productReview.helpers";

interface UseProductReviewParams {
  initialData: unknown;
}

export function useProductReview({ initialData }: UseProductReviewParams) {
  const data = rec(initialData);
  const [page, setPage] = useState(1);
  const [sortBy, setSortBy] = useState("latest");
  const [filterStar, setFilterStar] = useState(0);
  const [showSortMenu, setShowSortMenu] = useState(false);
  const [showFilterMenu, setShowFilterMenu] = useState(false);

  const perPage = 5;

  const average = data?.average ?? 0;
  const total = data?.total ?? 0;
  const stars = data?.stars ?? { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  const allReviews = rec(data?.reviews)?.data ?? [];

  // Filter by star
  const filtered =
    filterStar > 0
      ? filterList(allReviews, (r) => fieldsOf(r).rating === filterStar)
      : allReviews;

  // Sort
  const sorted = spreadList(filtered).sort((a, b) => {
    if (sortBy === "highest") return Number(fieldsOf(b).rating) - Number(fieldsOf(a).rating);
    if (sortBy === "lowest") return Number(fieldsOf(a).rating) - Number(fieldsOf(b).rating);
    return timeOf(fieldsOf(b).created_at) - timeOf(fieldsOf(a).created_at); // latest
  });

  // Paginate
  const totalPages = Math.ceil(sorted.length / perPage);
  const paginated = sorted.slice((page - 1) * perPage, page * perPage);

  const formatDate = (dateStr: unknown) => {
    const d = new Date(toDateInput(dateStr));
    return d.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const maxStarCount = Math.max(...valuesOf(stars).map(Number), 1);

  return {
    average, total, stars, maxStarCount, setFilterStar, filterStar, setPage,
    setShowSortMenu, showSortMenu, setShowFilterMenu, sortBy, setSortBy, showFilterMenu,
    paginated, formatDate, totalPages, page,
  };
}
