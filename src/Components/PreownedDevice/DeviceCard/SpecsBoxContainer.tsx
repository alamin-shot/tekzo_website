import { nodeOf } from "@/lib/render";
import { batteryLabel } from "@/helpers/batteryLabel";
import {
  attrsFind,
  attrName,
} from "@/helpers/PreownedDevice/DeviceCard/deviceCard.helpers";
import { fieldsOf, filterList, rec } from "@/lib/json";
import { QUALITY_STYLE } from "@/data/PreownedDevice/DeviceCard/deviceCard.data";
import type { JsonRecord } from "@/types/json";

interface SpecsBoxContainerProps {
  listing: unknown;
  lst: JsonRecord | undefined;
  qualityLevel: string | null;
}

export default function SpecsBoxContainer({ listing, lst, qualityLevel }: SpecsBoxContainerProps) {
  return (
    <div className="flex flex-col gap-2 pb-3 bg-dark p-2 lg:p-4  rounded-xl lg:rounded-2xl">
      {/* Storage */}
      {nodeOf(attrsFind(listing, (a) => attrName(a) === "Storage") && (
        <div className="flex items-center gap-1.5 text-xs lg:text-sm font-semibold text-gray-900">
          <span className="text-gray-700 font-semibold">Storage:</span>
          <span className="text-secondary">
            {nodeOf(fieldsOf(attrsFind(listing, (a) => attrName(a) === "Storage")).value)}
          </span>
        </div>
      ))}
      {/* Battery Health */}
      {nodeOf(lst?.battery_health && (
        <div className="flex items-center gap-1.5 text-xs lg:text-sm font-semibold text-gray-900">
          <span className="text-gray-700 font-semibold">
            Battery Health:
          </span>
          <span
            className={
              Number(lst?.battery_health) >= 85
                ? "text-secondary"
                : "text-amber-600"
            }
          >
            {batteryLabel(lst?.battery_health)}
          </span>
        </div>
      ))}
      {/* charging cycle count */}
      {nodeOf(lst?.charging_time && (
        <div className="flex items-center gap-1.5 text-xs lg:text-sm font-semibold text-gray-900">
          <span className="text-gray-700 font-semibold">
            Cycle Count:
          </span>
          <span>{nodeOf(lst?.charging_time)}</span>
        </div>
      ))}

      {/* Condition / Quality Badge */}
      {qualityLevel && (
        <div className="flex items-center gap-1.5 text-xs lg:text-sm font-semibold text-gray-900">
          <span className="text-gray-700 font-semibold">Condition:</span>
          <span
            className={`px-1.5 py-0.5 rounded text-[11px] uppercase border ${QUALITY_STYLE[qualityLevel]}`}
          >
            {qualityLevel}
          </span>
        </div>
      )}
      {/* Remaining Attributes */}
      {(listing === null || listing === undefined ? undefined : filterList(rec(listing)?.attributes, (a) => attrName(a) !== "Storage" && attrName(a) !== "Condition")
        .map((a, i) => (
          <div
            key={i}
            className="flex items-center gap-1.5 text-xs lg:text-sm font-semibold text-gray-900"
          >
            <span className="text-gray-700 font-semibold">
              {nodeOf(rec(a)?.name)}:
            </span>
            <span className="capitalize">{nodeOf(rec(a)?.value)}</span>
          </div>
        )))}
      {nodeOf(lst?.official_service_warranty && (
        <div className="flex items-center gap-1.5 text-xs lg:text-sm font-semibold text-gray-900">
          <span className="text-gray-700 font-semibold">
            Official Warranty:
          </span>
          <span>{nodeOf(lst?.official_service_warranty)}</span>
        </div>
      ))}
    </div>
  );
}
