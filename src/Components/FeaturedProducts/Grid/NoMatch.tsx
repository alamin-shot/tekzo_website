import { SearchX } from "lucide-react";
import Link from "next/link";
import { BUTTON } from "@/data/Showcase/showcase.data";
import { withoutSearch } from "@/helpers/FeaturedProducts/featuredPage.helpers";
import type { FeaturedQuery } from "@/types/components/FeaturedProducts/featuredPage.types";

export default function NoMatch({ query }: { query: FeaturedQuery }) {
  return (
    <div className="my-mt flex flex-col items-center rounded-[36px] bg-white px-6 py-20 text-center">
      <SearchX className="mb-5 size-12 text-ink-soft" strokeWidth={1.4} aria-hidden />
      <h2 className="max-w-full break-words text-2xl font-semibold text-ink">No featured products match “{query.search}”</h2>
      <p className="mb-7 mt-2 text-base text-ink-soft">Try another name, brand or category.</p>
      <Link href={withoutSearch(query)} className={`${BUTTON.dark} h-[54px] px-8 text-base`}>Clear search</Link>
    </div>
  );
}
