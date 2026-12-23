import {
  CX,
  CY,
  R_OUT,
  R_IN,
} from "@/Components/Affiliate/Charts/AffiliatePieCharts/affiliatePieCharts.data";

export const polar = (r: number, deg: number) => {
  const rad = ((deg - 90) * Math.PI) / 180;
  // rounded so server and browser render identical path strings (no hydration mismatch)
  return [Math.round((CX + r * Math.cos(rad)) * 100) / 100, Math.round((CY + r * Math.sin(rad)) * 100) / 100];
};

/** Path for one donut slice between two angles (degrees, clockwise from 12 o'clock). */
export function slicePath(start: number, end: number) {
  const large = end - start > 180 ? 1 : 0;
  const [x1, y1] = polar(R_OUT, start);
  const [x2, y2] = polar(R_OUT, end);
  const [x3, y3] = polar(R_IN, end);
  const [x4, y4] = polar(R_IN, start);
  return `M${x1} ${y1}A${R_OUT} ${R_OUT} 0 ${large} 1 ${x2} ${y2}L${x3} ${y3}A${R_IN} ${R_IN} 0 ${large} 0 ${x4} ${y4}Z`;
}
