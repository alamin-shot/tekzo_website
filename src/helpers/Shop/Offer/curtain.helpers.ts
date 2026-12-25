import { CURTAIN } from "@/data/Shop/Offer/offerStage.data";

type Curtain = { stage: HTMLElement; flood: HTMLElement; flyer: HTMLImageElement };

const SOFT = "cubic-bezier(0.65, 0, 0.35, 1)";
/** Width of an offer banner divided by its height. */
const BANNER = 3.76;

/** The next offer's colour spreads from its card, while its banner grows onto the stage. */
export async function coverStage({ stage, flood, flyer }: Curtain, colour: string, banner: HTMLImageElement | null): Promise<void> {
  const box = stage.getBoundingClientRect();
  const from = (banner ?? stage).getBoundingClientRect();
  const x = from.left + from.width / 2 - box.left;
  // Wide enough to reach the far corner
  const radius = Math.hypot(Math.max(x, box.width - x), box.height) + 40;
  Object.assign(flood.style, { visibility: "visible", background: colour, width: `${2 * radius}px`, height: `${2 * radius}px`, left: `${x - radius}px`, top: `${box.height - radius}px` });
  const moves = [flood.animate([{ transform: "scale(0)" }, { transform: "none" }], { duration: CURTAIN.cover, easing: SOFT, fill: "both" })];

  if (banner?.currentSrc) {
    const width = box.width * (box.width < 700 ? 0.92 : 0.8);
    const [left, top] = [(box.width - width) / 2, (box.height - width / BANNER) / 2];
    flyer.src = banner.currentSrc;
    Object.assign(flyer.style, { visibility: "visible", width: `${width}px`, height: `${width / BANNER}px`, left: `${left}px`, top: `${top}px` });
    const start = `translate(${from.left - box.left - left}px, ${from.top - box.top - top}px) scale(${from.width / width})`;
    moves.push(flyer.animate([{ transform: start }, { transform: "none" }], { duration: CURTAIN.cover, easing: SOFT, fill: "both" }));
  }
  await Promise.all(moves.map((move) => move.finished));
}

/** Both fade away over the new offer. */
export async function revealStage({ flood, flyer }: Curtain): Promise<void> {
  const timing = { duration: CURTAIN.reveal, easing: "ease-out", fill: "both" } as const;
  await Promise.all([
    flood.animate({ opacity: [1, 0] }, timing).finished,
    flyer.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translate(-6%, -6%) scale(1.12)" }], timing).finished,
  ]);
  for (const part of [flood, flyer]) {
    part.style.visibility = "hidden";
    part.getAnimations().forEach((move) => move.cancel());
  }
}
