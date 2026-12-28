/** Milliseconds of each step; claw.module.css has the same ones. */
export const STEP_MS = { drop: 800, grip: 400, lift: 1100, back: 550 };
/** Travel time per unit of the drawing, and its limits. */
export const TRAVEL_MS = { perUnit: 170, min: 160, max: 700 };

/** The part of the drawing the products stand in, and how high the claw lifts one. */
export const PIT = { left: -4.15, right: 3.7, floor: 0.95, behind: 0.24, size: 2.05, lifted: 4.3 };
/** Lean of the products from left to right, in degrees. */
export const TILTS = [-8, 6, -5, 8, -9, 5, 7, -7];

/** How far the claw goes in one second with the joystick right over. */
export const STICK_SPEED = 4.2;
/** Pixels a finger moves sideways before a tap becomes steering. */
export const STEER_START = 8;

/** sessionStorage: slugs grabbed during this visit. */
export const GRABBED_KEY = "tekzo-claw-grabs";

export const COUNT_WORDS = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight"];

/** Balls on top of the pile that hop when the claw closes near them: [x, y, picture]. */
export const LOOSE_BALLS: [number, number, number][] = [
  [-4.02, 1.3, 4], [-3.3, 1.52, 0], [-2.78, 1.24, 2], [-1.98, 1.44, 5], [-1.36, 1.2, 3], [-0.62, 1.5, 1], [0.12, 1.26, 0], [0.7, 1.46, 4], [1.5, 1.22, 2], [2.1, 1.5, 5], [2.86, 1.28, 3], [3.55, 1.45, 1],
];
