import { useState, useEffect, type Dispatch, type SetStateAction } from "react";
import getFeature from "@/services/storefront/getFeatureProduct";
import getHomeCategories from "@/services/storefront/getHomeCategories";
import { normalizeSearchResponse } from "@/helpers/search/mapSearchProduct";

interface UsePremiumModalContentParams {
  setIsModalOpen: Dispatch<SetStateAction<boolean>>;
}

export function usePremiumModalContent({ setIsModalOpen }: UsePremiumModalContentParams) {
  const [products, setProducts] = useState<unknown>(null);
  const [homeCat, setHomeCat] = useState<unknown>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getFeature();
        setProducts(data);
      } catch (error) {
        console.error("Failed to fetch product:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // get home cat
  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getHomeCategories();
        setHomeCat(data);
      } catch (error) {
        console.error("Failed to fetch product:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const closeModal = () => setIsModalOpen(false);
  // Featured rows come from the API raw; map them like search results so
  // both grids get the same null-safe prices and image handling.
  const featuredProducts = normalizeSearchResponse(products);

  return { homeCat, loading, closeModal, featuredProducts };
}
