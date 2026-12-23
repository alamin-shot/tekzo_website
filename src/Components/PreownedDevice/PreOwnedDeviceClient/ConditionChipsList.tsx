import { fieldsOf } from "@/lib/json";
import { idKey, nodeOf } from "@/lib/render";
import type { usePreOwnedDevice } from "@/Components/PreownedDevice/PreOwnedDeviceClient/hooks/usePreOwnedDevice";

type ConditionChipsListProps = Pick<
  ReturnType<typeof usePreOwnedDevice>,
  | "handleConditionFilter" | "selectedCondition" | "availableConditions"
>;

export default function ConditionChipsList({
  handleConditionFilter,
  selectedCondition,
  availableConditions,
}: ConditionChipsListProps) {
  return (
    <div className="flex flex-wrap items-center gap-2 mb-6 pb-6 border-b border-gray-200">
      <button
        onClick={() => handleConditionFilter(null)}
        className={`
                  shrink-0 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200
                  hover:scale-105 active:scale-95
                  ${
                    !selectedCondition
                      ? "bg-gradient-to-r from-teal-500 to-teal-500 text-white shadow-teal-500/30"
                      : "bg-white border-2 border-gray-200 text-gray-700 hover:border-teal-300 hover:bg-teal-50"
                  }
                `}
      >
        All Conditions
      </button>
      {availableConditions.map((condition) => {
        const isActive = selectedCondition === String(fieldsOf(condition).id);
        return (
          <button
            key={idKey(condition)}
            onClick={() => handleConditionFilter(String(fieldsOf(condition).id))}
            className={`
                      shrink-0 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200
                      hover:scale-105 active:scale-95
                      ${
                        isActive
                          ? "bg-gradient-to-r from-teal-500 to-teal-500 text-white shadow-lg shadow-teal-500/30"
                          : "bg-white border-2 border-gray-200 text-gray-700 hover:border-teal-300 hover:bg-teal-50"
                      }
                    `}
          >
            {nodeOf(fieldsOf(condition).name)}
          </button>
        );
      })}
    </div>
  );
}
