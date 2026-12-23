import ReviewProduct from "@/Components/Dashboard/Reviews/ReviewProduct";
import type { ParamsOnlyProps } from "@/types/route";

export default function ReviewProductPage({ params }: ParamsOnlyProps) {
  return <ReviewProduct params={params} />;
}
