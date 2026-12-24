import type { ReactNode } from "react";

export interface DeferredSectionProps {
  /** Usual height on a phone, in pixels. */
  height: number;
  children: ReactNode;
}
