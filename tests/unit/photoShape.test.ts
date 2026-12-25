import { describe, expect, it } from "vitest";
import { photoShape, photoStyle } from "@/helpers/Shop/Offer/photoShape.helpers";

/** RGBA pixels, see-through apart from one box. */
const picture = (w: number, h: number, box: { x: number; y: number; w: number; h: number }) => {
  const px = new Uint8Array(w * h * 4);
  for (let y = box.y; y < box.y + box.h; y++) for (let x = box.x; x < box.x + box.w; x++) px[(y * w + x) * 4 + 3] = 255;
  return px;
};
const pct = (value: unknown) => parseFloat(String(value));

describe("photoShape", () => {
  it("finds the product inside its empty edges", () => {
    expect(photoShape(picture(100, 100, { x: 20, y: 10, w: 50, h: 60 }), 100, 100)).toEqual({ cutout: true, ratio: 1, left: 0.2, top: 0.1, width: 0.5, height: 0.6 });
  });
  it("shows a photo with its own background whole", () => {
    expect(photoShape(picture(80, 40, { x: 0, y: 0, w: 80, h: 40 }), 80, 40)).toEqual({ cutout: false, ratio: 2, left: 0, top: 0, width: 1, height: 1 });
  });
  it("doesn't fail on an empty picture", () => {
    expect(photoShape(new Uint8Array(400), 10, 10).cutout).toBe(false);
    expect(photoShape(new Uint8Array(), 0, 0)).toMatchObject({ cutout: false, ratio: 1 });
  });
});

describe("photoStyle", () => {
  it("makes the product fill its place, centred, with its foot on the table", () => {
    for (const [w, h, box] of [[100, 100, { x: 20, y: 10, w: 50, h: 60 }], [200, 100, { x: 10, y: 5, w: 150, h: 50 }], [60, 120, { x: 0, y: 30, w: 20, h: 90 }]] as const) {
      const shape = photoShape(picture(w, h, box), w, h);
      const style = photoStyle(shape);
      const [left, top, width, height] = [style.left, style.top, style.width, style.height].map(pct);
      const [x0, x1] = [left + shape.left * width, left + (shape.left + shape.width) * width];
      const [y0, y1] = [top + shape.top * height, top + (shape.top + shape.height) * height];
      expect(Math.max(x1 - x0, y1 - y0)).toBeCloseTo(100, 1);
      expect((x0 + x1) / 2).toBeCloseTo(50, 1);
      expect(y1).toBeCloseTo(100, 1);
      expect(width / height).toBeCloseTo(shape.ratio, 2);
    }
  });
});
