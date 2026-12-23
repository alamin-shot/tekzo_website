import { MISSING_ID_MESSAGE } from "@/Components/Dashboard/Reviews/ReviewProduct/reviewProduct.data";
import { useEffect, type ChangeEvent } from "react";
import clientFetchAPI from "@/utils/clientFetchAPI";
import { rec, errMessage, fieldsOf } from "@/lib/json";
import type { useReviewState } from "@/Components/Dashboard/Reviews/ReviewProduct/hooks/useReviewState";

interface UseReviewSubmitParams {
  reviewState: ReturnType<typeof useReviewState>;
  product: unknown;
  file: File | null;
}

export function useReviewSubmit({ reviewState, product, file }: UseReviewSubmitParams) {
  const {
    id, loadedId, setLoadedId, setProduct, setError, setLoading, error, setFile,
    setFileName, setSuccess, rating, feedback, setFeedback, hoveredRating,
  } = reviewState;

  if (id !== loadedId) {
    setLoadedId(id);
    setProduct(null);
    setError(null);
    setLoading(Boolean(id));
  }

  const shownError = id ? error : MISSING_ID_MESSAGE;

  useEffect(() => {
    if (!id) {
      return;
    }
    const fetchProduct = async () => {
      try {
        const res = await clientFetchAPI(
          `/customer/delivered-products/${id}`,
          "GET",
        );
        setProduct(rec(res)?.data || null);
      } catch (err) {
        setError(errMessage(err) || "Failed to load product");
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id, setError, setLoading, setProduct]);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) {
      setFile(f);
      setFileName(f.name);
    }
  };

  const handlePost = async () => {
    setError(null);
    setSuccess(false);
    if (!product) {
      setError("Product not loaded");
      return;
    }
    if (!rating || rating < 1 || rating > 5) {
      setError("Rating must be between 1 and 5");
      return;
    }
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("order_detail_id", String(fieldsOf(product).id));
      formData.append("rating", String(rating));
      if (feedback) formData.append("comment", feedback);

      if (file) {
        formData.append("review_image", file);
      }

      await clientFetchAPI(`/customer/reviews`, "POST", formData);
      setSuccess(true);
      setFeedback("");
      setFile(null);
      setFileName("");
    } catch (err) {
      setError(errMessage(err) || "Failed to submit review");
    } finally {
      setLoading(false);
    }
  };

  const activeRating = hoveredRating || rating;

  return { shownError, activeRating, handleFileChange, handlePost };
}
