import { cache } from "react";
import fetchPublicAPI from "@/services/http/fetchPublicAPI";
import { dataOf, logFetchError } from "./shared";
import { isList } from "@/lib/json";

// ---------- Order statuses ----------

/**
 * GET /order-statuses: public and cached (backend doc §4). Raw entries; the
 * dashboard maps them in src/helpers/Dashboard/mapStatus.ts. [] on failure.
 */
export const getOrderStatuses = cache(async (): Promise<unknown[]> => {
  try {
    const result = await fetchPublicAPI("/order-statuses", {
      tags: ["order-statuses"],
      revalidate: 86400,
    });
    const data = dataOf(result);
    return isList(data) ? data : [];
  } catch (err) {
    logFetchError("Error fetching order statuses:", err);
    return [];
  }
});
