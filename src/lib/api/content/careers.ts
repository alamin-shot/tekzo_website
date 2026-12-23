import { cache } from "react";
import fetchPublicAPI from "@/lib/http/fetchPublicAPI";
import { dataOf, logFetchError } from "@/lib/api/shared";
import { isList } from "@/lib/json";

export const getCareers = cache(async (): Promise<unknown> => {
  try {
    const result = await fetchPublicAPI("/careers");
    const data = dataOf(result);
    if (data) return data;
    if (isList(result)) return result;
    return [];
  } catch (err) {
    logFetchError("Careers Fetch Error:", err);
    return [];
  }
});

export const getTeamMembers = cache(async (): Promise<unknown> => {
  try {
    const result = await fetchPublicAPI("/our-teams");
    return dataOf(result) ?? result ?? [];
  } catch (err) {
    logFetchError("Team Members Fetch Error:", err);
    return [];
  }
});

export const getJobDetails = cache(async (slug: unknown): Promise<unknown> => {
  try {
    const result = await fetchPublicAPI(`/careers/${slug}`);
    return dataOf(result) ?? null;
  } catch (err) {
    logFetchError("Job Details Fetch Error:", err);
    return null;
  }
});
