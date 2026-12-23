import { beforeEach, describe, expect, it, vi } from "vitest";
import { getBlogBySlug, getBlogsByTag } from "@/services/api/content/blogPosts";
import { getJobDetails } from "@/services/api/content/careers";
import { getPreOwnedProducts } from "@/services/api/devices/preOwned";
import { getOfferWithProducts } from "@/services/api/offers";
import { getOutlet } from "@/services/api/outletDetail";

const loaders: [string, (slug: string) => Promise<unknown>][] = [
  ["blog post", getBlogBySlug], ["blog tag", getBlogsByTag], ["job", getJobDetails],
  ["offer", getOfferWithProducts], ["outlet", getOutlet], ["used device", getPreOwnedProducts],
];
const reply = (status: number, body: unknown) => vi.stubGlobal("fetch", vi.fn(async () => new Response(JSON.stringify(body), { status })));

describe.each(loaders)("%s page", (_name, load) => {
  beforeEach(() => void vi.spyOn(console, "error").mockImplementation(() => {}));

  it("is a real 404 when the API says it does not exist", async () => {
    reply(404, { message: "Not found" });
    await expect(load("gone")).rejects.toMatchObject({ digest: expect.stringContaining("404") });
  });
  it("is an error, not a 404, when the API is broken", async () => {
    reply(500, { message: "Server Error" });
    await expect(load("exists")).rejects.toMatchObject({ status: 500 });
  });
  it("does not stop a deploy when the API is broken during the build", async () => {
    vi.stubEnv("NEXT_PHASE", "phase-production-build");
    reply(500, { message: "Server Error" });
    await expect(load("exists")).resolves.toBeNull();
    vi.unstubAllEnvs();
  });
});
