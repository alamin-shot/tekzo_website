import type { useAffiliateMobileDrawer } from "@/Components/Affiliate/AffiliateMobileDrawer/hooks/useAffiliateMobileDrawer";
import { buildNavSectionsPart1 } from "@/Components/Affiliate/AffiliateMobileDrawer/navSections/navSections.part1";
import { buildNavSectionsPart2 } from "@/Components/Affiliate/AffiliateMobileDrawer/navSections/navSections.part2";

export type BuildNavSectionsParams = Pick<
  ReturnType<typeof useAffiliateMobileDrawer>,
  | "derivedStats" | "coupons" | "promotedProducts"
>;

export const buildNavSections = ({ derivedStats, coupons, promotedProducts }: BuildNavSectionsParams) => [
  ...buildNavSectionsPart1({ derivedStats, coupons, promotedProducts }),
  ...buildNavSectionsPart2,
];
