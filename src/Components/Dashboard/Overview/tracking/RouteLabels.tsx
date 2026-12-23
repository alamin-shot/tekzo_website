import type { RouteLabelsProps } from "@/types/props/dashboard";
import { ROUTE_H, ROUTE_W } from "@/helpers/Dashboard/routeGeometry";

/** Delivery note above the truck, dashed drop line, "Step N of M" pill below. */
export default function RouteLabels({ x, y, step, total, note }: RouteLabelsProps) {
  const pill = `Step ${step + 1} of ${total}`;
  const pillW = pill.length * 4.3 + 14;
  const px = Math.min(Math.max(x - pillW / 2, 104), ROUTE_W - pillW - 2);

  return (
    <g>
      <line x1={x} x2={x} y1={y + 8} y2={ROUTE_H - 6} stroke="var(--dash-text-primary)" strokeOpacity="0.35" strokeDasharray="3 3" />
      {note ? (
        <text x={x + 4} y={y - 32} textAnchor={x > 170 ? "end" : "start"} fontSize="12" fontWeight="600" fill="var(--dash-text-primary)">
          {note}
        </text>
      ) : null}
      <g transform={`translate(${px} ${ROUTE_H - 8})`}>
        <rect width={pillW} height="15" rx="7.5" fill="var(--dash-card)" stroke="var(--dash-border)" />
        <text x={pillW / 2} y="10.4" textAnchor="middle" fontSize="8" fill="var(--dash-text-primary)">
          {pill}
        </text>
      </g>
    </g>
  );
}
