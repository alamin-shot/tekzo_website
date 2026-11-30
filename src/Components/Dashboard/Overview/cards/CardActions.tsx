import { ArrowUpRight } from "lucide-react";
import type { CardActionsProps } from "@/types/props/dashboard";
import IconButton from "../ui/IconButton";

/** The arrow link that sits in a card's notch. */
export default function CardActions({ href, label }: CardActionsProps) {
  return (
    <IconButton href={href} label={label}>
      <ArrowUpRight className="size-4" strokeWidth={1.8} aria-hidden />
    </IconButton>
  );
}
