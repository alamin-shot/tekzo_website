import { describe, expect, it } from "vitest";
import { anyHostImage, IMAGE_PLACEHOLDER } from "@/helpers/media";

describe("anyHostImage", () => {
  it("lets next/image resize pictures from our own hosts", () => {
    const url = "https://web-api.tekzo.com.bd/media/a.webp";
    expect(anyHostImage(url)).toEqual({ src: url, unoptimized: false });
    expect(anyHostImage("/logo.png")).toEqual({ src: "/logo.png", unoptimized: false });
  });

  it("loads other hosts and local previews directly, so the page can't crash", () => {
    for (const url of ["https://lh3.googleusercontent.com/a/photo", "blob:http://localhost/1-2-3"]) {
      expect(anyHostImage(url)).toEqual({ src: url, unoptimized: true });
    }
  });

  it("shows the placeholder when there is no picture", () => {
    for (const value of [null, undefined, "", "  ", 5]) {
      expect(anyHostImage(value)).toEqual({ src: IMAGE_PLACEHOLDER, unoptimized: false });
    }
  });
});
