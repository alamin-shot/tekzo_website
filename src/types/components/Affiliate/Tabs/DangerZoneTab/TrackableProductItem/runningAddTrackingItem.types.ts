import type { useDangerZoneTab } from "@/hooks/Affiliate/Tabs/DangerZoneTab/useDangerZoneTab";
import type { PromoterResult } from "@/types/props/affiliate";

export type TrackableProductItemProps = Pick<
  ReturnType<typeof useDangerZoneTab>,
  | "isLight" | "handleAddFromSearch"
> & {
  product: PromoterResult;
  imageUrl: string;
  name: string;
  price: number;
  hasDiscount: boolean | 0;
  regularPrice: number;
  isRunning: boolean;
};
