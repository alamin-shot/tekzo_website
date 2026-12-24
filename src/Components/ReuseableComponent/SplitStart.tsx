import { Activity } from "react";
import type { LayoutProps } from "@/types/props/layout";

/**
 * A part of the page that starts up (hydrates) on its own. Without it React
 * starts the whole page as one block, and a tap during loading has to wait for
 * all of it (INP). With it, React first starts the part that was tapped, and
 * does the rest in between.
 *
 * Don't use <Suspense> for this: React then moves the part to a hidden block at
 * the end of the HTML, and search and AI crawlers that don't run JavaScript see
 * an almost empty page. <Activity> leaves the HTML where it is.
 */
export default function SplitStart({ children }: LayoutProps) {
  return <Activity mode="visible">{children}</Activity>;
}
