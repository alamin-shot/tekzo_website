import { Suspense } from "react";
import type { DeferredSectionProps } from "@/types/props/layout";

/**
 * A page section below the first screen that starts up (hydrates) on its own.
 * Without it React starts the whole page as one block, and a tap during loading
 * has to wait for all of it (INP). With it, React first starts the part that was
 * tapped, and does the rest in between.
 *
 * Only for sections below the first screen, or fixed on top of it (`height` 0): React sends a large section at the
 * end of the HTML and moves it into place while the page is being read. `height`
 * (usual height on a phone) keeps its space until then.
 */
export default function SplitStart({ height, children }: DeferredSectionProps) {
  return <Suspense fallback={<div aria-hidden style={{ height }} />}>{children}</Suspense>;
}
