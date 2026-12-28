"use client";

import { Plus } from "lucide-react";
import CompareColumn from "@/Components/Showcase/Dialogs/CompareColumn";
import DialogFrame from "@/Components/Showcase/Dialogs/DialogFrame";
import { MAX_COMPARE } from "@/data/Showcase/showcase.data";
import { compareSentence, nounOf } from "@/helpers/Showcase/showcaseText.helpers";
import { useCompareTray } from "@/stores/compareTray.store";
import css from "@/app/styles/showcase/dialog.module.css";

/** Products are wide columns; the tile that adds another is a narrow one. */
const COLUMNS = ["", "lg:grid-cols-[1.7fr_1fr_3.4fr]", "lg:grid-cols-[1.7fr_1.7fr_1fr_1.7fr]", "lg:grid-cols-[1.7fr_1.7fr_1.7fr_1fr]", "lg:grid-cols-4"];

export default function CompareDialog({ onClose }: { onClose: () => void }) {
  const items = useCompareTray((s) => s.items);
  const title = items.length ? `Compare ${items.length} ${nounOf(items)}` : "Nothing to compare yet";
  const note = items.length > 1 ? compareSentence(items) : "Add another product to see them side by side.";
  const highest = Math.max(...items.map(({ price }) => price), 1);

  return (
    <DialogFrame label={title} className={css.compare} onClose={onClose}>
      <div className="px-12 pb-14 pt-11 max-lg:p-8 max-sm:px-3.5 max-sm:py-5">
        <h2 className="pr-16 text-[42px] font-semibold leading-tight tracking-tight text-ink max-lg:text-3xl max-sm:text-2xl">{title}</h2>
        <p className="min-h-7 pr-16 pt-1 text-lg text-ink-soft max-sm:text-sm" aria-live="polite">{note}</p>
        <ul className={`mt-6 grid gap-5 max-lg:grid-cols-2 ${COLUMNS[items.length]} max-sm:gap-x-2.5 max-sm:gap-y-6`}>
          {items.map((product) => <CompareColumn key={product.slug} product={product} highest={highest} onLeave={onClose} />)}
          {items.length < MAX_COMPARE ? (
            <li>
              <button type="button" onClick={onClose} className="flex aspect-[25/34] w-full max-lg:aspect-[5/4] cursor-pointer flex-col items-center justify-center gap-5 rounded-[30px] border-2 border-dashed border-ink/25 text-lg font-medium text-ink transition-colors hover:border-secondary hover:text-secondary focus-visible:outline-2 focus-visible:outline-secondary max-sm:gap-2 max-sm:rounded-2xl max-sm:text-sm">
                <Plus className="size-8 max-sm:size-6" strokeWidth={1.8} aria-hidden />
                <span className="max-w-32">Add another to compare</span>
              </button>
            </li>
          ) : null}
        </ul>
      </div>
    </DialogFrame>
  );
}
