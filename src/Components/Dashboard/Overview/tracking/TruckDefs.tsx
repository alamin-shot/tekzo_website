import type { TruckDefsProps } from "@/types/props/dashboard";

/**
 * Gradients and filters for the truck. Render once inside the host <svg>.
 * Cargo box: teal (brand) accent via currentColor. Glass, rim, tyre and the shadow
 * blur are the confirmed neutral greys; the headlight glow is white.
 */
export default function TruckDefs({ id }: TruckDefsProps) {
  return (
    <defs>
      <linearGradient id={`${id}-box`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" className="text-teal-400" stopColor="currentColor" />
        <stop offset="1" className="text-teal-600" stopColor="currentColor" />
      </linearGradient>
      <linearGradient id={`${id}-glass`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#e9f3ff" />
        <stop offset="0.5" stopColor="#9fb4c8" />
        <stop offset="1" stopColor="#4d5f70" />
      </linearGradient>
      <radialGradient id={`${id}-rim`} cx="0.35" cy="0.35" r="0.75">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset="0.55" stopColor="#c9c9c4" />
        <stop offset="1" stopColor="#6d6d68" />
      </radialGradient>
      <radialGradient id={`${id}-tire`} cx="0.4" cy="0.35" r="0.7">
        <stop offset="0" stopColor="#3a3a3a" />
        <stop offset="1" stopColor="#050505" />
      </radialGradient>
      <radialGradient id={`${id}-glow`}>
        <stop offset="0" stopColor="#fff" stopOpacity="0.9" />
        <stop offset="1" stopColor="#fff" stopOpacity="0" />
      </radialGradient>
      <filter id={`${id}-shadow`} x="-50%" y="-200%" width="200%" height="500%">
        <feGaussianBlur stdDeviation="1.6" />
      </filter>
    </defs>
  );
}
