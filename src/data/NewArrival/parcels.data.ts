import type { ParcelSlot } from "@/types/components/NewArrival/parcels.types";

/** The first product drops in at the front; the second is in the box that is already a little open. */
export const PARCEL_SLOTS: ParcelSlot[] = ["front", "right", "left", "small"];
/** Its lid stands up from the start, with the product looking out. */
export const AJAR_SLOT: ParcelSlot = "right";

/** Pieces of the tape that curls up; parcels.module.css bends each of them. */
export const TAPE_PIECES = 8;

/** Milliseconds: the tape coming off by itself, and from the lid moving to the product showing. */
export const PEEL_MS = 1000;
export const REVEAL_MS = 650;
/** Let go after this share of the tape and it comes off by itself; before it, it springs back. */
export const PEEL_DONE = 0.6;
/** Pixels a pointer moves before a tap becomes a drag. */
export const DRAG_START = 6;

/** sessionStorage: slugs of the parcels opened during this visit. */
export const OPENED_KEY = "tekzo-opened-parcels";
