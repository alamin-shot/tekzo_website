import { nodeOf } from "@/lib/render";
import { formatHtml } from "@/helpers/formatHtml";
import type { JsonRecord } from "@/types/json";

interface KeyFeaturesMobileProps {
  pd: JsonRecord | undefined;
}

export default function KeyFeaturesMobile({ pd }: KeyFeaturesMobileProps) {
  return (
    <>
      {nodeOf(pd?.short_description && (
        <div className="lg:hidden text-gray-600 text-sm border border-gray-300 rounded-xl p-3 ">
          <span className="inline-block text-xs py-2 px-3 mb-3 bg-gray-100 rounded-lg">Key Features</span>
          <div
            className="text-xs rendered-html"
            dangerouslySetInnerHTML={{
              __html: formatHtml(pd?.short_description),
            }}
          ></div>
        </div>
      ))}
    </>
  );
}
