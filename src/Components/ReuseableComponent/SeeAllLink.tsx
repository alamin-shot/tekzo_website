import { MdArrowForward } from "react-icons/md";
import PreFetchLink from "./CustomUIComponent/PreFetchLink";

type SeeAllLinkProps = {
  href: string;
  /** "link" sits on the page background; "chip" stays legible on a photo banner. */
  variant?: "link" | "chip";
  className?: string;
};

const VARIANTS = {
  link: "text-secondary hover:text-primary",
  chip: "bg-white/95 text-gray-900 hover:text-secondary rounded-lg px-3 py-1.5 shadow-sm",
};

/** The "See all →" link at the end of a section heading. */
export default function SeeAllLink({ href, variant = "link", className = "" }: SeeAllLinkProps) {
  return (
    <PreFetchLink
      prefetch={false}
      href={href}
      className={`group inline-flex shrink-0 items-center gap-1 text-sm font-semibold whitespace-nowrap transition-colors ${VARIANTS[variant]} ${className}`}
    >
      See all
      <MdArrowForward className="text-base transition-transform group-hover:translate-x-0.5" />
    </PreFetchLink>
  );
}
