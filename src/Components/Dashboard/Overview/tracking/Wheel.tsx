import type { WheelProps } from "@/types/props/dashboard";

/** Tyre + shaded rim + spokes (confirmed greys); the spokes spin while the truck moves. */
export default function Wheel({ id, cx, spinning }: WheelProps) {
  return (
    <g transform={`translate(${cx} -4.6)`}>
      <circle r="5.2" fill={`url(#${id}-tire)`} />
      <circle r="4.9" fill="none" stroke="#fff" strokeOpacity="0.08" strokeWidth="0.6" />
      <circle r="2.8" fill={`url(#${id}-rim)`} />
      <g className={spinning ? "ov-animate-wheel" : undefined}>
        <path d="M0 -2.4V2.4M-2.4 0H2.4M-1.7 -1.7L1.7 1.7M-1.7 1.7L1.7 -1.7" stroke="#5a5a55" strokeWidth="0.45" />
      </g>
      <circle r="0.9" fill="#2b2b2b" />
    </g>
  );
}
