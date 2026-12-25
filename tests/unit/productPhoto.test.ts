import sharp from "sharp";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { photoStyle } from "@/helpers/Shop/Offer/photoShape.helpers";
import { getPhotoShape } from "@/services/media/productPhoto.service";

vi.mock("next/cache", () => ({ unstable_cache: (read: unknown) => read }));

const URL_ = "https://web-api.tekzo.com.bd/media/photo.webp";
const answer = (reply: () => Promise<Response>) => vi.stubGlobal("fetch", vi.fn(reply));
const picture = (alpha: number) => sharp({ create: { width: 40, height: 20, channels: 4, background: { r: 255, g: 255, b: 255, alpha } } }).png().toBuffer();

describe("getPhotoShape", () => {
  beforeEach(() => void vi.spyOn(console, "error").mockImplementation(() => {}));

  it("doesn't take a photo it couldn't read for one with its own background", async () => {
    const failures = [
      () => Promise.reject(new DOMException("The operation was aborted due to timeout", "TimeoutError")),
      async () => new Response("", { status: 503 }),
      async () => new Response("not a picture"),
    ];
    for (const failure of failures) {
      answer(failure);
      const shape = await getPhotoShape(URL_);
      expect(shape.cutout).toBe(true);
      expect(photoStyle(shape)).toEqual({ left: "0.000%", top: "0.000%", width: "100.000%", height: "100.000%" });
    }
  });

  it("knows a photo with its own background, and its proportions", async () => {
    const png = await picture(1);
    answer(async () => new Response(new Uint8Array(png)));
    expect(await getPhotoShape(URL_)).toMatchObject({ cutout: false, ratio: 2 });
  });

  it("never fetches the site's own placeholder", async () => {
    answer(async () => new Response(""));
    expect((await getPhotoShape("/placeholder.jpg")).cutout).toBe(false);
    expect(fetch).not.toHaveBeenCalled();
  });
});
