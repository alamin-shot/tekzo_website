import { cache } from "react";
import { failPage } from "@/services/api/pageFailure";
import fetchPublicAPI from "@/services/http/fetchPublicAPI";
import { dataOf, logFetchError } from "@/services/api/shared";

export const getOutlet = cache(async (slug: string): Promise<unknown> => {
  try {
    const result = await fetchPublicAPI(`/outlets/${slug}/detail`, { revalidate: 3600 });
    return dataOf(result) ?? null;
  } catch (err) {
    logFetchError("Outlet Detail Fetch Error:", err);
    failPage(err);
    return null;
  }
});
