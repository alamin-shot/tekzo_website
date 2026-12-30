/** Lets the receipt appear first. */
export const POINTS_POPUP_DELAY_MS = 500;

/** How long the popup stays on screen. */
export const POINTS_POPUP_MS = 4000;

export const EARNED_POINTS_TEXT = {
  credited: (points: string) => `You earned ${points} points!`,
  pending: (points: string) => `You'll get ${points} points after delivery`,
};
