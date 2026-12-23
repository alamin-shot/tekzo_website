import { SectionBlock } from "@/Components/Compare/CompareResult/SectionBlock";
import { OVERVIEW_FIELDS } from "@/Components/Compare/CompareResult/compareResult.data";
import { Row } from "@/Components/Compare/CompareResult/Row";
import { keyFrom } from "@/lib/render";
import type { CompareGroupedSpec } from "@/types/props/checkout";

interface ComparisonTablesListProps {
  p1Name: {};
  p2Name: {};
  productList: ({} | null)[];
  hasSpecs: boolean;
  groupedSpecs: CompareGroupedSpec[];
  selectedCount: number;
}

export default function ComparisonTablesList({
  p1Name,
  p2Name,
  productList,
  hasSpecs,
  groupedSpecs,
  selectedCount,
}: ComparisonTablesListProps) {
  return (
    <div className="mt-6 space-y-3 ">
      {/* overview */}
      <SectionBlock title="Overview" p1Name={p1Name} p2Name={p2Name}>
        {OVERVIEW_FIELDS.map(({ label, get }) => (
          <Row
            key={label}
            label={label}
            left={get(productList[0])}
            right={get(productList[1])}
          />
        ))}
      </SectionBlock>

      {/* spec sections */}
      {hasSpecs &&
        groupedSpecs.map((section) => (
          <SectionBlock
            key={keyFrom(section.id ?? section.name)}
            title={section.name}
            p1Name={p1Name}
            p2Name={p2Name}
          >
            {section.rows.map((item, i) => (
              <Row
                key={`${String(section.id)}-${String(item.id || i)}`}
                label={item.name}
                left={item.left}
                right={item.right}
              />
            ))}
          </SectionBlock>
        ))}

      {selectedCount === 2 && !hasSpecs && (
        <div className="rounded-2xl border border-dashed border-gray-200 bg-gray-50 p-6 text-center text-sm text-gray-400">
          No specification data available for the selected products.
        </div>
      )}
    </div>
  );
}
