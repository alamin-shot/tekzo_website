import { nodeOf } from "@/lib/render";
import type { useSellYourDevice } from "@/Components/SellYourDevice/hooks/useSellYourDevice";

type ListingSectionProps = Pick<
  ReturnType<typeof useSellYourDevice>,
  | "form" | "isEditing"
>;

export default function ListingSection({ form, isEditing }: ListingSectionProps) {
  return (
    <p className="text-gray-500 mb-6 text-sm">
      Your listing for{" "}
      <span className="font-semibold text-gray-700">
        &quot;{nodeOf(form.ad_title)}&quot;
      </span>{" "}
      {isEditing
        ? "has been updated and is under review."
        : "is under review. We’ll notify you once it goes live."}
    </p>
  );
}
