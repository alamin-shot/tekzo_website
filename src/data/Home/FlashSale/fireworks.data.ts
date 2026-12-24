// Positions are percentages of the card.
export type Burst = { x: number; y: number; delay: number; radius: number; duration: number; rise: number; palette: string[]; flash?: number };

export const GOLD = ["#FFD24A", "#FFB547", "#FFF3B0"];
export const CANDY = ["#FF4D8D", "#FFD24A", "#4DE1FF", "#9B6BFF"];
export const EMBER = ["#FF6B3D", "#FFB547", "#FFFFFF"];
export const AURORA = ["#3DFFB5", "#4DA6FF", "#FFFFFF", "#FF7AE6"];
export const FIESTA = ["#FF3D3D", "#FFD24A", "#3DFF7A", "#4DA6FF", "#FF7AE6", "#FFFFFF"];

export const BURSTS: Burst[] = [
  // super bursts: cover the card
  { x: 50, y: 32, delay: 0, radius: 175, duration: 4.2, rise: 220, palette: FIESTA, flash: 2.2 },
  { x: 40, y: 68, delay: 2.1, radius: 160, duration: 4.2, rise: 180, palette: CANDY, flash: 2 },
  // regular bursts
  { x: 80, y: 12, delay: 0.7, radius: 70, duration: 3.2, rise: 170, palette: GOLD },
  { x: 18, y: 14, delay: 1.4, radius: 62, duration: 3.6, rise: 150, palette: AURORA },
  { x: 70, y: 80, delay: 2.8, radius: 58, duration: 3.4, rise: 120, palette: EMBER },
  { x: 88, y: 48, delay: 3.3, radius: 54, duration: 3.0, rise: 130, palette: CANDY },
  { x: 12, y: 52, delay: 1.0, radius: 56, duration: 3.8, rise: 110, palette: FIESTA },
  { x: 28, y: 90, delay: 3.7, radius: 50, duration: 3.3, rise: 90, palette: GOLD },
];

// Sparks in the outer and the inner ring of each burst.
export const OUTER_SPARKS = 22;
export const INNER_SPARKS = 12;

// Twinkling glitter in the background between bursts.
export const GLITTER = Array.from({ length: 18 }, (_, i) => ({
  x: (i * 37 + 11) % 100,
  y: (i * 53 + 7) % 100,
  delay: (i * 0.37) % 2.4,
  color: FIESTA[i % FIESTA.length],
}));
