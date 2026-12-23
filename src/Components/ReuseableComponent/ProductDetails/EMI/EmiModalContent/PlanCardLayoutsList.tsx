import type { useEmiModalContent } from "@/Components/ReuseableComponent/ProductDetails/EMI/EmiModalContent/hooks/useEmiModalContent";

type PlanCardLayoutsListProps = Pick<
  ReturnType<typeof useEmiModalContent>,
  | "loading" | "error" | "installmentsDisplay"
>;

export default function PlanCardLayoutsList({ loading, error, installmentsDisplay }: PlanCardLayoutsListProps) {
  return (
    <div className="space-y-1.5 lg:space-y-2 h-[250px] lg:h-[320px] 2xl:h-[430px] overflow-y-scroll lg:rounded-2xl">
      {/* Table Header row */}
      <div className="grid grid-cols-3 bg-[#F0EEF1] text-gray-500 text-xs md:text-sm font-medium px-4 md:px-6 py-3 rounded-xl">
        <div className="text-center">Plan (Monthly)</div>
        <div className="text-center">EMI</div>
        <div className="text-center">Effective Cost</div>
      </div>

      {/* Row entries */}
      {loading ? (
        // Skeleton Loader for Plans
        <>
          {[1, 2, 3, 4].map((i) => (
            <div
              key={`skeleton-plan-${i}`}
              className="grid grid-cols-3 bg-[#EAEBED] items-center px-4 md:px-6 py-2 lg:py-4 rounded-xl gap-2"
            >
              <div className="h-6 bg-gray-300 rounded animate-pulse" />
              <div className="flex flex-col gap-1">
                <div className="h-5 bg-gray-300 rounded animate-pulse" />
                <div className="h-3 bg-gray-300 rounded animate-pulse w-3/4 mx-auto" />
              </div>
              <div className="h-6 bg-gray-300 rounded animate-pulse" />
            </div>
          ))}
        </>
      ) : error ? (
        <div className="text-red-400 text-sm p-4 text-center col-span-3">
          Error loading plans
        </div>
      ) : installmentsDisplay.length === 0 ? (
        <div className="text-gray-400 text-sm p-4 text-center col-span-3">
          No plans available
        </div>
      ) : (
        installmentsDisplay.map((plan) => (
          <div
            key={plan.month}
            className="grid grid-cols-3 bg-[#EAEBED] items-center px-4 md:px-6 py-2 lg:py-4 rounded-xl"
          >
            <div className="font-semibold text-gray-700 text-xs md:text-lg text-center">
              {plan.month}
            </div>
            <div className="text-center text-xs 2xl:text-base">
              <div className="text-secondary font-semibold ">
                ৳ {plan.emi}
              </div>
              <div className="text-[10px] 2xl:text-xs text-gray-500 mt-0.5">
                EMI Charge {plan.rate}%
              </div>
            </div>
            <div className="text-center font-semibold text-secondary text-xs md:text-base 2xl:text-lg">
              ৳ {plan.cost}
            </div>
          </div>
        ))
      )}
    </div>
  );
}
