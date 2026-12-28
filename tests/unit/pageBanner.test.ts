import { beforeEach, describe, expect, it, vi } from "vitest";
import { getPageBanner } from "@/services/media/pageBanner.service";

vi.mock("next/cache", () => ({ unstable_cache: (read: unknown) => read }));

const STANDARD = "/all-product-banner.webp";
const PICTURE = "https://web-api.tekzo.com.bd/media/banner.webp";
const server = (answer: () => Promise<Response>) => vi.stubGlobal("fetch", vi.fn(answer));

describe("getPageBanner", () => {
  beforeEach(() => void vi.spyOn(console, "error").mockImplementation(() => {}));

  it("shows the POS picture when its file is there", async () => {
    server(async () => new Response(null, { status: 200 }));
    expect(await getPageBanner(PICTURE)).toBe(PICTURE);
  });

  it("shows the standard one while the file is missing or can't be checked", async () => {
    server(async () => new Response(null, { status: 404 }));
    expect(await getPageBanner(PICTURE)).toBe(STANDARD);
    server(async () => { throw new Error("no answer"); });
    expect(await getPageBanner(PICTURE)).toBe(STANDARD);
  });

  it("asks nothing when there is no usable picture", async () => {
    server(async () => new Response(null, { status: 200 }));
    for (const value of [null, undefined, "", 5, "https://unknown.example/a.webp"]) expect(await getPageBanner(value)).toBe(STANDARD);
    expect(fetch).not.toHaveBeenCalled();
  });
});
