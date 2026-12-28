"use client";

import Link from "next/link";
import { useNotice } from "@/hooks/Showcase/useNotice";
import css from "@/app/styles/showcase/dialog.module.css";
import { useShowcaseStore } from "@/stores/showcase.store";

const NEXT = "shrink-0 cursor-pointer rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink hover:bg-done-bg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

/** The result of an action, above the bottom menu. The live region is always there, so screen readers read each message. */
export default function Notice() {
  const { notice, clearNotice } = useNotice();
  const openCompare = useShowcaseStore((s) => s.openCompare);

  return (
    <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-3 bottom-24 z-[3050] flex justify-center">
      {notice ? (
        <div key={notice.id} className={`${css.message} pointer-events-auto flex max-w-xl items-center gap-4 rounded-3xl py-3 pl-5 text-[15px] leading-snug text-white shadow-xl ${notice.next ? "pr-3" : "pr-5"} ${notice.tone === "error" ? "bg-save" : "bg-ink"}`}>
          <span className="line-clamp-3">{notice.text}</span>
          {notice.next === "compare" ? <button type="button" onClick={openCompare} className={NEXT}>Compare</button> : null}
          {notice.next === "checkout" ? <Link href="/checkout" onClick={clearNotice} className={NEXT}>Checkout</Link> : null}
        </div>
      ) : null}
    </div>
  );
}
