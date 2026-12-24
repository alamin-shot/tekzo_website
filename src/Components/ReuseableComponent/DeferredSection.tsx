import SplitStart from "@/Components/ReuseableComponent/SplitStart";
import type { DeferredSectionProps } from "@/types/props/layout";

/**
 * A page section below the first screen. The browser skips its layout and
 * paint until the visitor scrolls near it (`.defer-offscreen` in theme.css);
 * its HTML is still there for search engines and "find in page".
 *
 * `height` is the section's usual height on a phone, so the scrollbar is right
 * before the section has been shown. Don't put anything `fixed` inside without
 * a portal: it would be placed relative to the section.
 */
export default function DeferredSection({ height, children }: DeferredSectionProps) {
  return (
    <div className="defer-offscreen empty:hidden" style={{ containIntrinsicBlockSize: `auto ${height}px` }}>
      <SplitStart height={height}>{children}</SplitStart>
    </div>
  );
}
