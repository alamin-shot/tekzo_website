import type { StepDotsProps } from "@/types/props/dashboard";

/** Checkpoints on the road: done = primary text, current = brand green + ping, upcoming = hollow. */
export default function StepDots({ route, step }: StepDotsProps) {
  return (
    <g>
      {route.map(([x, y], i) => {
        if (i === step) {
          return (
            <g key={i} className="text-dash-accent">
              <circle cx={x} cy={y} r="4" fill="currentColor" className="ov-animate-ping-ring" />
              <circle cx={x} cy={y} r="3.6" fill="currentColor" stroke="var(--dash-text-primary)" strokeWidth="1.6" />
            </g>
          );
        }
        const done = i < step;
        return (
          <circle
            key={i}
            cx={x}
            cy={y}
            r="2.6"
            fill={done ? "var(--dash-text-primary)" : "var(--dash-card)"}
            stroke={done ? "var(--dash-text-primary)" : "var(--dash-text-muted)"}
            strokeWidth="1.2"
          />
        );
      })}
    </g>
  );
}
