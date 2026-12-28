"use client";

import type { ReactNode } from "react";
import { useTiltArea } from "@/hooks/Showcase/useTiltArea";

/** Products inside turn a little towards the mouse. */
export default function TiltArea({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useTiltArea<HTMLDivElement>();
  return <div ref={ref} className={className}>{children}</div>;
}
