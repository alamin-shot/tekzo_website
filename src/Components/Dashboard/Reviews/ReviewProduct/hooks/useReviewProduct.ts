import { useReviewState } from "@/Components/Dashboard/Reviews/ReviewProduct/hooks/useReviewState";
import { useReviewSubmit } from "@/Components/Dashboard/Reviews/ReviewProduct/hooks/useReviewSubmit";
import { rec } from "@/lib/json";
import type { SegmentParams } from "@/types/route";

interface UseReviewProductParams {
  params: Promise<SegmentParams>;
}

export function useReviewProduct({ params }: UseReviewProductParams) {
  const reviewState = useReviewState({ params });
  const {
    id, product, feedback, file, setFeedback, loading, success, setRating,
    setHoveredRating, fileInputRef, fileName,
  } = reviewState;
  const { shownError, activeRating, handleFileChange, handlePost } = useReviewSubmit({ reviewState, product, file });

  const RATING_LABELS: Record<number, string> = {
    5: "Outstanding - 5 Stars",
    4: "Very Good - 4 Stars",
    3: "Average - 3 Stars",
    2: "Below Expectations - 2 Stars",
    1: "Poor - 1 Star",
  };

  const p = rec(product);

  return {
    loading, product, shownError, success, p, setRating, setHoveredRating, activeRating,
    RATING_LABELS, feedback, setFeedback, fileInputRef, fileName, handleFileChange,
    handlePost,
  };
}
