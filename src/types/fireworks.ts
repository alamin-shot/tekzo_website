/** Page → fireworks worker. Every part is optional; the canvas comes once, first. */
export interface FireworksMessage {
  canvas?: OffscreenCanvas;
  size?: { width: number; height: number; scale: number };
  isPlaying?: boolean;
}
