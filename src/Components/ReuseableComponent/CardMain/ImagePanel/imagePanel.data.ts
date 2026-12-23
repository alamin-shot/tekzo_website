import type { useCardMain } from "@/Components/ReuseableComponent/CardMain/hooks/useCardMain";
import type { JsonRecord } from "@/types/json";

export interface ImagePanelProps {
  cardMain: ReturnType<typeof useCardMain>;
  p: JsonRecord | undefined;
  from: unknown;
  image: unknown;
  name: unknown;
  fromCategory: unknown;
  categoryLink: unknown;
  categoryName: unknown;
  offerLink: unknown;
  offerName: unknown;
  categoryPageLink: unknown;
  categoryPageName: unknown;
  brandLink: unknown;
  brandName: unknown;
  category: unknown;
}
