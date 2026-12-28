import { Check, CircleDollarSign, Clock, ShieldCheck, X } from "lucide-react";
import { promisesOf, statusText } from "@/helpers/Showcase/showcaseText.helpers";
import type { ShowcaseProductProps } from "@/types/components/Showcase/showcase.types";

const STATUS_ICON = { ready: Check, soon: Clock, out: X } as const;

/** Only what the shop's data says about this product. */
export default function QuickViewFacts({ product }: ShowcaseProductProps) {
  const facts = [
    { Icon: STATUS_ICON[product.status], text: statusText(product), show: true },
    ...promisesOf(product).map((text) => ({ Icon: ShieldCheck, text, show: true })),
    { Icon: CircleDollarSign, text: `Earn ${product.points} points on this order`, show: product.points > 0 },
  ].filter(({ show }) => show);

  return (
    <ul className="space-y-4 text-lg leading-tight text-ink max-md:space-y-2.5 max-md:text-base">
      {facts.map(({ Icon, text }) => <li key={text} className="flex items-center gap-3"><Icon className="size-5.5 shrink-0 text-secondary" strokeWidth={1.7} aria-hidden />{text}</li>)}
    </ul>
  );
}
