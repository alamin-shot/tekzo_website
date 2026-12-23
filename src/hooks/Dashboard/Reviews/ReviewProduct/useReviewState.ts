import { use, useState, useRef } from "react";
import type { SegmentParams } from "@/types/route";

interface UseReviewStateParams {
  params: Promise<SegmentParams>;
}

export function useReviewState({ params }: UseReviewStateParams) {
  const { id } = use(params);
  const [rating, setRating] = useState(5);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [fileName, setFileName] = useState("");
  const [product, setProduct] = useState<unknown>(null);
  // Starts loading straight away when there is a product to fetch
  const [loading, setLoading] = useState(() => Boolean(id));
  const [error, setError] = useState<unknown>(null);
  const [success, setSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // A different product in the URL starts a fresh load (adjusting state
  // during render instead of in the effect below).
  const [loadedId, setLoadedId] = useState(id);

  return {
    id, loadedId, setLoadedId, setProduct, setError, setLoading, error, setFile,
    setFileName, setSuccess, product, rating, feedback, file, setFeedback, hoveredRating,
    loading, success, setRating, setHoveredRating, fileInputRef, fileName,
  };
}
