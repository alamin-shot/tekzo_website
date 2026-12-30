import { nodeOf } from "@/lib/render";
import { formatHtml } from "@/helpers/formatHtml";
import type { usePreOwnedDevice } from "@/hooks/PreownedDevice/PreOwnedDeviceClient/usePreOwnedDevice";
import StockSummary from "@/Components/PreownedDevice/PreOwnedDeviceClient/StockSummary";
import type { UsedModelStock } from "@/types/components/PreownedDevice/usedModel.types";

type ProductInfoProps = Pick<
  ReturnType<typeof usePreOwnedDevice>,
  | "product" | "keyFeatures" | "setShowConditionModal"
> & { stock: UsedModelStock };

export default function ProductInfo({ product, stock, keyFeatures, setShowConditionModal }: ProductInfoProps) {
  return (
    <div className="lg:col-span-8">
      <div className="flex flex-col h-full">
        {/* Product Title & Description */}
        <div className="mb-4">
          <h1 className="text-2xl lg:text-3xl font-extrabold text-gray-900 leading-tight mb-3">
            {nodeOf(product?.product_name)}
          </h1>
          <StockSummary stock={stock} />
          <div className="max-h-30 overflow-auto">
            <div
              className="text-sm lg:text-base text-gray-600 leading-relaxed rendered-html"
              dangerouslySetInnerHTML={{
                __html: formatHtml(product?.short_description),
              }}
            ></div>
          </div>
        </div>

        {/* Product Quality Badges */}
        <div className="grid grid-cols-2 gap-2.5 ">
          {keyFeatures.map((feature, idx) => (
            <div
              key={idx}
              className="relative overflow-hidden rounded-xl border-2 border-gray-200 bg-white p-3 hover:shadow-md hover:border-teal-400 transition-all duration-300 group"
            >
              {/* Subtle gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-teal-500/5 to-teal-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="relative flex items-center gap-3">
                <div className="text-2xl shrink-0 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs lg:text-sm font-bold text-gray-900 mb-0.5 leading-tight">
                    {feature.label}
                  </p>
                  <p className="text-[10px] lg:text-xs text-gray-500 leading-snug">
                    {feature.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
        {/* Learn More About Condition Button */}
        <button
          onClick={() => setShowConditionModal(true)}
          className="inline-flex items-center gap-2 px-4 py-2 mt-3 bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white text-sm font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-300 group"
        >
          <svg
            className="w-4 h-4 group-hover:scale-110 transition-transform"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          Learn About Device Conditions
        </button>
      </div>
    </div>
  );
}
