import type { TruckProps } from "@/types/props/dashboard";
import Wheel from "./Wheel";

/**
 * Faux-3D delivery truck facing right, ground contact at y = 0, spanning
 * roughly x −32…32. Cargo box in the teal (brand) accent, cab in the h1 colour pair
 * (slate-900 / white); the remaining hex values are the confirmed greys.
 */
export default function Truck({ id, moving }: TruckProps) {
  return (
    <g>
      <ellipse cx="0" cy="0.6" rx="31" ry="2.6" fill="#000" opacity="0.28" filter={`url(#${id}-shadow)`} />

      {moving ? (
        <g className="ov-animate-speed" stroke="var(--dash-text-primary)" strokeLinecap="round" strokeOpacity="0.35">
          <path d="M-36 -24H-44M-38 -17H-50M-36 -10H-43" strokeWidth="1.1" />
        </g>
      ) : null}

      <g className={moving ? "ov-animate-bob" : undefined}>
        {/* cargo box: top face, side face, front face */}
        <path d="M-30 -31L-26 -35H10L6 -31Z" className="text-teal-300" fill="currentColor" />
        <path d="M6 -31L10 -35V-13L6 -9Z" className="text-teal-700" fill="currentColor" />
        <rect x="-30" y="-31" width="36" height="22" rx="2.2" fill={`url(#${id}-box)`} />
        <path d="M-30 -29.5H6" className="text-teal-200" stroke="currentColor" strokeOpacity="0.7" strokeWidth="0.8" />
        <path d="M-18 -30V-10M-6 -30V-10" className="text-teal-800" stroke="currentColor" strokeOpacity="0.25" strokeWidth="0.7" />
        <rect x="-26" y="-23" width="20" height="4.2" rx="2.1" className="text-slate-900" fill="currentColor" />
        <circle cx="-23.6" cy="-20.9" r="1.1" className="text-teal-300" fill="currentColor" />

        {/* cab */}
        <path d="M9 -26.5L12 -29.5H19.5L22.5 -26.5Z" fill="#5a5a5a" />
        <path
          d="M7 -9V-24.5Q7 -26.5 9 -26.5H19.8Q21.6 -26.5 22.7 -25L28.6 -16.6Q29.6 -15.2 29.6 -13.4V-9Z"
          className="text-slate-900 dark:text-white"
          fill="currentColor"
        />
        <path d="M10.4 -24H19.4L24.4 -17H10.4Z" fill={`url(#${id}-glass)`} />
        <path d="M13.5 -24H16.2L12.6 -17H10.4V-19.2Z" fill="#fff" opacity="0.55" />

        {/* headlight + glow (white at 90%), bumper, chassis */}
        <circle cx="30.5" cy="-12.6" r="4.5" fill={`url(#${id}-glow)`} />
        <rect x="27.6" y="-13.9" width="2.4" height="2.4" rx="0.8" fill="#fff" opacity="0.9" />
        <rect x="-31" y="-10" width="38.5" height="3.2" rx="1.2" fill="#161616" />
        <rect x="6.5" y="-9.4" width="24.2" height="2.8" rx="1.2" fill="#2f2f2f" />
        <rect x="27" y="-9" width="3.6" height="1.6" rx="0.6" fill="#8a8a85" />
      </g>

      <Wheel id={id} cx={-21} spinning={moving} />
      <Wheel id={id} cx={-9.5} spinning={moving} />
      <Wheel id={id} cx={20.5} spinning={moving} />
    </g>
  );
}
