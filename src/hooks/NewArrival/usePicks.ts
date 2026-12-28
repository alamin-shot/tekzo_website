import { useState } from "react";
import type { ShowcaseProduct } from "@/types/components/Showcase/showcase.types";

type Round = { left: ShowcaseProduct; right: ShowcaseProduct };

/** A winner against one challenger at a time. The winner keeps its side; the challenger takes the other. */
export function usePicks(products: ShowcaseProduct[]) {
  const first: Round = { left: products[0], right: products[1] };
  const rounds = products.length - 1;
  const [round, setRound] = useState(first);
  const [picked, setPicked] = useState(0);
  const [winner, setWinner] = useState<ShowcaseProduct | null>(null);

  const pick = (side: keyof Round) => {
    const next = products[picked + 2];
    setPicked(picked + 1);
    if (!next) setWinner(round[side]);
    else setRound(side === "left" ? { left: round.left, right: next } : { left: next, right: round.right });
  };

  const restart = () => {
    setRound(first);
    setPicked(0);
    setWinner(null);
  };

  return { round, rounds, picked, winner, pick, restart };
}
