import DeviceCard from "@/Components/PreownedDevice/DeviceCard";
import { idKey } from "@/lib/render";

/** Sold units of a model that still has others on sale. */
export default function RecentlySold({ units }: { units: unknown[] }) {
  if (!units.length) return null;

  return (
    <section aria-labelledby="recently-sold" className="py-6 lg:py-8">
      <h2 id="recently-sold" className="text-2xl md:text-3xl font-extrabold text-gray-900 leading-tight mb-6">
        Recently sold
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 2xl:grid-cols-5 gap-3 2xl:gap-4">
        {units.map((unit) => (
          <DeviceCard key={idKey(unit)} listing={unit} isSold />
        ))}
      </div>
    </section>
  );
}
