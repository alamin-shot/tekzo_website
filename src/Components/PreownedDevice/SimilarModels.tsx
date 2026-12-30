import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";
import type { SimilarModel } from "@/types/components/PreownedDevice/usedModel.types";

/** Where to go from a model that is sold out. */
export default function SimilarModels({ models }: { models: SimilarModel[] }) {
  if (!models.length) return null;

  return (
    <nav aria-labelledby="similar-models" className="mb-6">
      <h3 id="similar-models" className="text-base font-bold text-gray-900 mb-3">Models in stock now</h3>
      <ul className="flex flex-wrap gap-2">
        {models.map(({ slug, name, available }) => (
          <li key={slug}>
            <PreFetchLink
              prefetch={false}
              href={`/used-device/${slug}`}
              className="flex min-h-11 items-center gap-2 rounded-xl border-2 border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-900 transition-colors hover:border-teal-300 hover:bg-teal-50"
            >
              {name} <span className="font-medium text-gray-500">{`${available} available`}</span>
            </PreFetchLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
