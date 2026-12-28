import Link from "next/link";
import { BUTTON } from "@/data/Showcase/showcase.data";
import { pageNumbers } from "@/helpers/NewArrival/pageNumbers.helpers";
import { formatNumber } from "@/lib/formatNumber";
import type { ArrivalProgress } from "@/types/components/NewArrival/arrivalPage.types";

interface ArrivalProgressBarProps {
  progress: ArrivalProgress;
  /** The address of a page of this same list, filters included. */
  hrefOf: (page: number) => string;
}

/** "You've seen 12 of 383", the way to the next page, and the page numbers. All of them are plain links. */
export default function ArrivalProgressBar({ progress, hrefOf }: ArrivalProgressBarProps) {
  const { page, lastPage, perPage, seen, total } = progress;
  if (!total) return null;
  const next = Math.min(perPage, total - seen);

  return (
    <nav aria-label="Pages" className="mt-16 flex flex-wrap items-center justify-center gap-x-7 gap-y-5 text-base text-ink max-sm:mt-10">
      <p>You’ve seen {formatNumber(seen)} of {formatNumber(total)}</p>
      <progress value={seen} max={total} aria-label="Products seen" className="h-2 w-[380px] max-w-full appearance-none overflow-hidden rounded-full bg-[#d0dcda] max-sm:w-full [&::-moz-progress-bar]:rounded-full [&::-moz-progress-bar]:bg-secondary [&::-webkit-progress-bar]:bg-transparent [&::-webkit-progress-value]:rounded-full [&::-webkit-progress-value]:bg-secondary" />
      {page < lastPage && next > 0 ? <Link href={hrefOf(page + 1)} className={`${BUTTON.dark} h-[54px] px-7 text-base`}>Show the next {next}</Link> : null}
      {lastPage > 1 ? (
        <ul className="flex items-center gap-2">
          {pageNumbers(page, lastPage).map((n, i) => (
            <li key={n ?? `gap-${i}`}>
              {n === null ? <span aria-hidden className="grid size-11 place-items-center">…</span> : (
                <Link href={hrefOf(n)} prefetch={false} aria-label={`Page ${n}`} aria-current={n === page ? "page" : undefined}
                  className="grid size-11 place-items-center rounded-full outline-offset-2 transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-secondary aria-[current=page]:bg-secondary aria-[current=page]:text-white">{n}</Link>
              )}
            </li>
          ))}
        </ul>
      ) : null}
    </nav>
  );
}
