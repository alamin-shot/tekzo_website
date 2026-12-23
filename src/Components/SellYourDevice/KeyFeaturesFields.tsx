import { SectionCard } from "@/Components/SellYourDevice/SectionCard";
import { inputValue } from "@/lib/render";
import { PRIMARY } from "@/Components/SellYourDevice/sellYourDevice.data";
import type { useSellYourDevice } from "@/Components/SellYourDevice/hooks/useSellYourDevice";

type KeyFeaturesFieldsProps = Pick<
  ReturnType<typeof useSellYourDevice>,
  | "features" | "updateFeature" | "removeFeature" | "addFeature"
>;

export default function KeyFeaturesFields({ features, updateFeature, removeFeature, addFeature }: KeyFeaturesFieldsProps) {
  return (
    <SectionCard title="Key Features" icon="⚡">
      <p className="text-xs text-gray-400 mb-4">
        Add specific specs of your device (e.g. Camera: 48MP, Display:
        AMOLED)
      </p>
      <div className="space-y-2.5">
        {features.map((f, i) => (
          <div key={i} className="flex gap-2 items-center">
            <input
              type="text"
              placeholder="Feature (e.g. Camera)"
              className="flex-1 px-3 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-700 bg-white outline-none focus:ring-2 focus:ring-orange-100 transition"
              value={inputValue(f.key)}
              onChange={(e) => updateFeature(i, "key", e.target.value)}
            />
            <span className="text-gray-300 text-sm font-bold flex-shrink-0">
              :
            </span>
            <input
              type="text"
              placeholder="Value (e.g. 48MP)"
              className="flex-1 px-3 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-700 bg-white outline-none focus:ring-2 focus:ring-orange-100 transition"
              value={inputValue(f.value)}
              onChange={(e) => updateFeature(i, "value", e.target.value)}
            />
            {features.length > 1 && (
              <button
                type="button"
                onClick={() => removeFeature(i)}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-red-400 hover:bg-red-50 transition flex-shrink-0"
              >
                ✕
              </button>
            )}
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={addFeature}
        className="mt-3 flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-xl border-2 border-dashed transition hover:opacity-80"
        style={{
          color: PRIMARY,
          borderColor: PRIMARY,
          background: "#fff8f5",
        }}
      >
        <span className="text-lg leading-none font-bold">+</span> Add
        Feature
      </button>
    </SectionCard>
  );
}
