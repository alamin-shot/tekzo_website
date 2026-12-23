import { cache } from "react";
import { failPage } from "@/services/api/pageFailure";
import fetchPublicAPI from "@/services/http/fetchPublicAPI";
import { dataOf, logFetchError } from "@/services/api/shared";

export const getUsedDevices = cache(async (query: unknown): Promise<unknown> => {
  try {
    const result = await fetchPublicAPI(`/pre-owneds?${query}`, {
      tags: ["used-devices"],
      revalidate: false,
    });
    return dataOf(result) ?? { pre_owneds: [], seoData: null, pagination: null };
  } catch (err) {
    logFetchError("Used Devices Fetch Error:", err);
    return { pre_owneds: [], seoData: null, pagination: null };
  }
});

// pre-owned product variant — same endpoint prefix, supports preOwnedId, no tags
export const getUsedDeviceProduct = cache(async (slug: unknown, preOwnedId?: unknown): Promise<unknown> => {
  try {
    const endpoint = preOwnedId ? `/product/${slug}?preOwnedId=${preOwnedId}` : `/product/${slug}`;
    const result = await fetchPublicAPI(endpoint, {
      tags: ["used-devices", `used-device-${slug}`],
      revalidate: false,
    });
    return dataOf(result) ?? null;
  } catch (err) {
    logFetchError("Used Device Product Fetch Error:", err);
    failPage(err);
    return null;
  }
});

export const getConditions = cache(async (): Promise<unknown> => {
  try {
    const result = await fetchPublicAPI("/conditions");
    return dataOf(result) ?? [];
  } catch (err) {
    logFetchError("Conditions Fetch Error:", err);
    return [];
  }
});

export const getStorages = cache(async (): Promise<unknown> => {
  try {
    const result = await fetchPublicAPI("/storages");
    return dataOf(result) ?? [];
  } catch (err) {
    logFetchError("Storages Fetch Error:", err);
    return [];
  }
});
