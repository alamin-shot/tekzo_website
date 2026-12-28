"use client";

import dynamic from "next/dynamic";
import ComparePill from "@/Components/Showcase/ComparePill";
import Notice from "@/Components/Showcase/Notice";
import { useShowcaseLayer } from "@/hooks/Showcase/useShowcaseLayer";

// Downloaded when first opened
const QuickView = dynamic(() => import("@/Components/Showcase/Dialogs/QuickView"), { ssr: false });
const CompareDialog = dynamic(() => import("@/Components/Showcase/Dialogs/CompareDialog"), { ssr: false });

/** What floats over a showcase page: messages, the compare list and the dialogs. Put it on the page once. */
export default function ShowcaseLayer() {
  const { dialog, closeDialog } = useShowcaseLayer();
  return (
    <>
      <ComparePill />
      {dialog ? null : <Notice />}
      {dialog?.kind === "quick" ? <QuickView key={dialog.product.slug} product={dialog.product} onClose={closeDialog} /> : null}
      {dialog?.kind === "compare" ? <CompareDialog onClose={closeDialog} /> : null}
    </>
  );
}
