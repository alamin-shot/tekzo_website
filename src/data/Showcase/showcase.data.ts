/** Products side by side in the compare dialog. */
export const MAX_COMPARE = 4;
/** How long a message stays, in milliseconds. */
export const NOTICE_MS = 5000;
/** "Added to cart" shows this long before the button offers the checkout. */
export const ADDED_MS = 2200;

const round = "inline-flex items-center justify-center rounded-full cursor-pointer transition-colors outline-offset-2 focus-visible:outline-2 focus-visible:outline-secondary disabled:cursor-default";

/** Looks of the showcase buttons. Only "Buy now" has the gradient. */
export const BUTTON = {
  buy: `${round} gap-2.5 font-medium text-white bg-linear-[95deg] from-secondary to-primary hover:brightness-95`,
  dark: `${round} gap-2.5 font-medium text-white bg-ink hover:bg-[#0a3a30]`,
  outline: `${round} gap-2.5 font-medium text-ink bg-white border border-ink hover:bg-ink hover:text-white`,
  done: `${round} gap-2.5 font-medium text-done bg-done-bg`,
  icon: `${round} shrink-0 text-ink bg-white border border-ink/20 hover:border-ink`,
  iconOn: `${round} shrink-0 text-white bg-secondary border border-secondary`,
} as const;

/** The bar under a scene. Eight finds need smaller thumbnails and a second line sooner than four. */
export const FINDS_LOOK = {
  few: {
    bar: "flex min-h-[132px] items-center gap-x-11 gap-y-4 px-11 py-5 max-xl:flex-wrap max-xl:px-6 max-sm:px-4",
    list: "flex gap-2.5",
    thumb: "size-[66px] max-sm:size-14",
    find: "ml-auto flex min-h-[78px] items-center gap-x-11 gap-y-3 max-xl:ml-0 max-xl:w-full max-xl:justify-between max-sm:min-h-[132px] max-sm:flex-col max-sm:items-stretch",
    price: "min-w-0 xl:max-w-[340px] xl:text-right xl:[&_p]:justify-end",
  },
  many: {
    bar: "flex min-h-[132px] items-center gap-x-10 gap-y-4 px-11 py-5 max-2xl:flex-wrap max-xl:px-6 max-sm:px-4",
    list: "flex gap-2.5 max-sm:grid max-sm:w-full max-sm:grid-cols-4",
    thumb: "size-[66px] max-[1800px]:size-13 max-sm:h-14 max-sm:w-full",
    find: "ml-auto flex min-h-[78px] items-center gap-x-10 gap-y-3 max-2xl:ml-0 max-2xl:w-full max-2xl:justify-between max-sm:min-h-[132px] max-sm:flex-col max-sm:items-stretch",
    price: "min-w-0 2xl:max-w-[340px] 2xl:text-right 2xl:[&_p]:justify-end",
  },
} as const;
