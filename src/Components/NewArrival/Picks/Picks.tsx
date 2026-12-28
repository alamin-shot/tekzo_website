"use client";

import PickChoice from "@/Components/NewArrival/Picks/PickChoice";
import PickWinner from "@/Components/NewArrival/Picks/PickWinner";
import { usePicks } from "@/hooks/NewArrival/usePicks";
import type { ShowcaseProduct } from "@/types/components/Showcase/showcase.types";

/** "Which one would you pick?": two columns of the grid. */
export default function Picks({ products }: { products: ShowcaseProduct[] }) {
  const { round, rounds, picked, winner, pick, restart } = usePicks(products);

  return (
    <section aria-label="Which one would you pick?" className="flex h-full min-h-[430px] gap-5.5 rounded-[36px] bg-[#02261f] p-7.5 text-white max-lg:min-h-0 max-lg:flex-col max-sm:gap-4 max-sm:rounded-3xl max-sm:p-4">
      <div className="flex shrink-0 flex-col lg:w-[28%]">
        <h3 className="text-[35px] font-semibold leading-[1.08] tracking-tight max-xl:text-2xl">Which one would you pick?</h3>
        <p className="mt-3 text-base leading-snug text-white/75 max-sm:text-sm">Tap your favourite. Four quick picks and we’ll show your best match.</p>
        <div className="mt-auto pt-5">
          <div className="grid grid-cols-4 gap-1.5" aria-hidden>
            {Array.from({ length: rounds }, (_, i) => <i key={i} className={`h-[7px] rounded-full transition-colors ${i <= picked ? "bg-white" : "bg-white/20"}`} />)}
          </div>
          <p className="mt-3 text-base text-white/85 max-sm:text-sm" aria-live="polite">{winner ? `Your pick: ${winner.name}` : `Pick ${picked + 1} of ${rounds}`}</p>
        </div>
      </div>
      <div className="relative flex min-w-0 grow gap-3.5 max-lg:min-h-[280px]">
        {winner ? <PickWinner product={winner} onRestart={restart} /> : (
          <>
            <PickChoice key={`left-${round.left.slug}`} product={round.left} onPick={() => pick("left")} />
            <PickChoice key={`right-${round.right.slug}`} product={round.right} onPick={() => pick("right")} />
            <span aria-hidden className="pointer-events-none absolute left-1/2 top-[44%] grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-lg font-semibold text-ink max-sm:size-12 max-sm:text-base">or</span>
          </>
        )}
      </div>
    </section>
  );
}
