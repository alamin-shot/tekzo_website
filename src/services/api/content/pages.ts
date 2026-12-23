import { cache } from "react";
import { failPage } from "@/services/api/pageFailure";
import fetchPublicAPI from "@/services/http/fetchPublicAPI";
import { dataOf, logFetchError } from "@/services/api/shared";
import type { FaqsResult, OutletsResult } from "@/types/content";
import { orList, rec } from "@/lib/json";

// ---------- Policies / FAQ / outlets / careers ----------

export const getPolicies = cache(async (): Promise<unknown> => {
  try {
    const result = await fetchPublicAPI("/policies", {
      tags: ["policies"],
      revalidate: false,
    });
    return dataOf(result) ?? [];
  } catch (err) {
    logFetchError("Policies Fetch Error:", err);
    return [];
  }
});

export const getPolicyBySlug = cache(async (slug: unknown): Promise<unknown> => {
  try {
    const result = await fetchPublicAPI(`/policies/${slug}`, {
      tags: [`policy-${slug}`],
      revalidate: false,
    });
    return dataOf(result) ?? null;
  } catch (err) {
    logFetchError("Policy Fetch Error:", err);
    failPage(err);
    return null;
  }
});

export const getFaqs = cache(async (): Promise<FaqsResult> => {
  try {
    const result = await fetchPublicAPI("/faqs", {
      tags: ["faqs"],
      revalidate: false,
    });
    const data = dataOf(result);
    if (!data) return { faqs: [], seoData: {} };
    return {
      faqs: orList(rec(data)?.faqs).flat().filter(Boolean),
      seoData: rec(data)?.seoData || {},
    };
  } catch (err) {
    logFetchError("FAQ Fetch Error:", err);
    return { faqs: [], seoData: {} };
  }
});

export const getOutlets = cache(async (): Promise<OutletsResult> => {
  try {
    const result = await fetchPublicAPI("/outlets", {
      tags: ["outlets"],
      revalidate: false,
    });
    const data = rec(dataOf(result));
    return {
      outlets: data?.outlets ?? [],
      seoData: data?.seoData ?? null,
    };
  } catch (err) {
    logFetchError("Outlets Fetch Error:", err);
    return { outlets: [], seoData: null };
  }
});
