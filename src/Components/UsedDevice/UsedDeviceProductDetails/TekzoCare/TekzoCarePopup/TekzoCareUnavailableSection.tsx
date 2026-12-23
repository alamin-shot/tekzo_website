import { lengthStrict, mapOpt, fieldsOf } from "@/lib/json";
import TekzoCarePopupItem from "@/Components/UsedDevice/UsedDeviceProductDetails/TekzoCare/TekzoCarePopup/TekzoCarePopupItem";
import { idKey } from "@/lib/render";
import type { useTekzoCarePopup } from "@/Components/UsedDevice/UsedDeviceProductDetails/TekzoCare/TekzoCarePopup/hooks/useTekzoCarePopup";

type TekzoCareUnavailableSectionProps = Pick<
  ReturnType<typeof useTekzoCarePopup>,
  | "selectedPlanId" | "getAmountData" | "setSelectedPlanId"
> & {
  careData: unknown;
};

export default function TekzoCareUnavailableSection({ careData, selectedPlanId, getAmountData, setSelectedPlanId }: TekzoCareUnavailableSectionProps) {
  return (
    <div className="flex flex-col gap-2 overflow-y-auto pb-0.5">
      {/* Price summary (single-line): product price + plan price = total */}
      {/* <div className="w-full mb-2">
        <div className="w-full flex items-center justify-between text-xs font-medium gap-3 whitespace-nowrap">
          <div className="text-gray-600">Price</div>
          <div className="flex items-center gap-2">
            <span>
              ৳{(selectedVariant?.regular_price ?? 0).toLocaleString()}
            </span>
            <span className="text-gray-400">+</span>
            <span>
              ৳
              {(selectedPlanId
                ? (getAmountData(
                    careData?.find((p) => p.id === selectedPlanId),
                  )?.amount ?? 0)
                : 0
              ).toLocaleString()}
            </span>
            <span className="text-gray-400">=</span>
            <span className="text-primary font-bold">
              ৳
              {(
                (selectedVariant?.regular_price ?? 0) +
                (selectedPlanId
                  ? (getAmountData(
                      careData?.find((p) => p.id === selectedPlanId),
                    )?.amount ?? 0)
                  : 0)
              ).toLocaleString()}
            </span>
          </div>
        </div>
      </div> */}
      {/* not available care */}
      {(!careData || lengthStrict(careData) === 0) && (
        <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 border border-gray-100 rounded-lg text-sm text-gray-500">
          <svg
            className="w-4 h-4 text-gray-400 shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <span>Tekzo Care is unavailable for this item.</span>
        </div>
      )}

      {/* Plan List */}
      {mapOpt(careData, (planRaw) => {
        // `plan.id` throws for a null plan, as before
        const plan = fieldsOf(planRaw);
        const isActive = selectedPlanId === plan.id;
        const amountData = getAmountData(planRaw);
        return (
          <TekzoCarePopupItem
            key={idKey(planRaw)}
            setSelectedPlanId={setSelectedPlanId}
            plan={plan}
            isActive={isActive}
            amountData={amountData}
          />
        );
      })}

      {/* (old multi-line breakdown removed) */}
      {/* selection toggle: clicking an active plan will deselect it */}
    </div>
  );
}
