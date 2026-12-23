import fetchAPI from "@/services/http/fetchAPI";
import { rec } from "@/lib/json";

export async function getEliteTiers() {
  try {
    const result = await fetchAPI("/elite");
    return rec(result)?.data || [];
  } catch {
    return [];
  }
}
