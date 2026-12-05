"use client";

import { useId, useSyncExternalStore } from "react";
import type { TrackingRouteProps } from "@/types/props/dashboard";
import { smoothPath } from "@/lib/dashboard/smoothPath";
import { buildRoute, gridY, ROUTE_H, ROUTE_W } from "@/lib/dashboard/routeGeometry";
import RouteLabels from "./RouteLabels";
import StepDots from "./StepDots";
import StepPills from "./StepPills";
import Truck from "./Truck";
import TruckDefs from "./TruckDefs";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function subscribeMotion(onChange: () => void): () => void {
  const mq = window.matchMedia(REDUCED_MOTION);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

/** SMIL <animateMotion> ignores CSS media queries, so the drive-in is skipped in JS too. */
function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => true,
  );
}

export default function TrackingRoute({ flow, step, label, note }: TrackingRouteProps) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const reduced = usePrefersReducedMotion();
  const route = buildRoute(flow.length);
  const road = smoothPath(route);
  const travelled = smoothPath(route, step);
  const [tx, ty] = route[step];
  const [x0] = route[0];
  // Only "On the way" (the step before the last) actually drives.
  const moving = !reduced && step === flow.length - 2;
  const animate = !reduced && step > 0;

  return (
    <div className="relative">
      <StepPills flow={flow} step={step} />
      <svg viewBox={`0 0 ${ROUTE_W} ${ROUTE_H}`} className="h-[214px] w-full overflow-visible" role="img" aria-label={`Order status: ${label}`}>
        <TruckDefs id={id} />
        <linearGradient id={`${id}-fill`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" className="text-dash-accent" stopColor="currentColor" stopOpacity="0.3" />
          <stop offset="1" className="text-dash-accent" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>

        {gridY(flow.length).map((y) => (
          <line key={y} x1="0" x2={ROUTE_W} y1={y} y2={y} stroke="var(--dash-border)" strokeWidth="0.75" />
        ))}

        {step > 0 ? <path d={`${travelled} L${tx},${ROUTE_H} L${x0},${ROUTE_H} Z`} fill={`url(#${id}-fill)`} /> : null}
        <path d={road} fill="none" stroke="var(--dash-pill-bg-hover)" strokeWidth="13" strokeLinecap="round" />
        {step > 0 ? (
          <path d={travelled} fill="none" className="ov-animate-draw-line text-dash-accent" stroke="currentColor" strokeWidth="13" strokeLinecap="round" />
        ) : null}
        <path d={road} fill="none" stroke="var(--dash-card)" strokeWidth="0.9" strokeDasharray="4 4" />
        <StepDots route={route} step={step} />
        <RouteLabels x={tx} y={ty} step={step} total={flow.length} note={note} />

        {/* key replays the drive-in when the step changes */}
        <g key={step} transform={animate ? undefined : `translate(${tx} ${ty})`}>
          {animate ? (
            <animateMotion dur="2.4s" fill="freeze" rotate="auto" path={travelled} calcMode="spline" keyTimes="0;1" keySplines="0.22 1 0.36 1" />
          ) : null}
          <g transform="translate(0 3) scale(0.92)">
            <Truck id={id} moving={moving} />
          </g>
        </g>
      </svg>
    </div>
  );
}
