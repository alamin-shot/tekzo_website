import { PRIMARY } from "@/Components/SellYourDevice/sellYourDevice.data";
import { nodeOf } from "@/lib/render";

/** Shown while the listing being edited is fetched. */
export function ListingLoadingNotice() {
  return (
    <div className="max-w-2xl mx-auto py-20 text-center text-gray-400 text-sm">
      Loading your listing…
    </div>
  );
}

/** Shown when the listing being edited could not be fetched. */
export function ListingLoadErrorNotice({ loadError }: { loadError: unknown }) {
  return (
    <div className="max-w-2xl mx-auto py-20 text-center text-sm" style={{ color: PRIMARY }}>
      {nodeOf(loadError)}
    </div>
  );
}
