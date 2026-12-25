import type { PhotoShape } from "@/types/components/Shop/Offer/offerStage.types";

/** Products on the turntable; the offer's own page lists them all. */
export const STAGE_PRODUCTS = 8;

/** A photo with its own background: all of it is shown, with round corners. */
export const WHOLE_PHOTO: PhotoShape = { cutout: false, ratio: 1, left: 0, top: 0, width: 1, height: 1 };
/** A photo that couldn't be read, so nothing is known about it: shown as it is. */
export const UNREAD_PHOTO: PhotoShape = { ...WHOLE_PHOTO, cutout: true };

/** The spring that brings a product to the front. */
export const SPIN_SPRING = { type: "spring", stiffness: 130, damping: 21, mass: 1, restDelta: 0.001, restSpeed: 0.01 } as const;
/** The first turn of the table: starts fast, lands softly. */
export const ENTRANCE_SPIN = { duration: 1.7, ease: [0.22, 1, 0.36, 1] } as const;
/** How far the table is turned, in products, when a curtain opens. */
export const CURTAIN_TURN = 2.2;

/** The wiggle that shows the table can turn. */
export const INVITE = { every: 4500, times: 3, turn: 0.13, duration: 1 } as const;

/** Seconds for a price to drop. */
export const PRICE_DROP = 0.95;

/** The curtain between two offers, in milliseconds. */
export const CURTAIN = { cover: 620, reveal: 460, photoWait: 1500 } as const;
