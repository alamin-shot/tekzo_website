import Image from "next/image";
import type { ThemedDealSection } from "@/types/components/FlashSale/deals.types";
import DealClock from "@/Components/FlashSale/Deals/DealClock";
import { formatDealDay, formatDealEnd } from "@/helpers/bangladeshTime";
import { maxDiscountPercent } from "@/helpers/FlashSale/deals.helpers";
import { countLabel } from "@/helpers/FlashSale/dealProducts.helpers";
import styles from "@/Components/FlashSale/Deals/dealTicket.module.css";

/** Banner, tear line, and a stub with the deal's name, countdown and dates. */
export default function DealTicket({ deal }: { deal: ThemedDealSection }) {
  const { title, banner, startAt, endAt, products, progress } = deal;
  const percent = maxDiscountPercent(products);

  return (
    <header className={`${styles.ticket} ${banner ? "" : styles.plain}`}>
      {banner ? (
        <div className={styles.art}>
          <Image src={banner} alt="" fill sizes="(max-width: 1024px) 100vw, 66vw" className="object-cover" />
        </div>
      ) : null}
      <div className={styles.stub}>
        <div>
          <h2 className="line-clamp-2 text-lg font-bold leading-snug @4xl:text-xl">{title}</h2>
          <p className="mt-0.5 text-sm">
            {countLabel(products.length)}
            {percent > 0 ? `, up to ${percent}% off` : null}
          </p>
        </div>
        {endAt === null ? null : (
          <>
            <DealClock endAt={endAt} />
            <div>
              {progress === null ? null : (
                <div className={`${styles.track} relative h-1.5 rounded-full`} aria-hidden>
                  <span className="absolute inset-y-0 left-0 rounded-full bg-current" style={{ width: `${progress}%` }} />
                  <span className={`${styles.knob} absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-current`} style={{ left: `${progress}%` }} />
                </div>
              )}
              <p className="mt-2 flex flex-wrap justify-between gap-x-3 text-[12.5px]">
                {startAt === null ? null : <span>Started {formatDealDay(startAt)}</span>}
                <span>Ends {formatDealEnd(endAt)}</span>
              </p>
            </div>
          </>
        )}
      </div>
    </header>
  );
}
