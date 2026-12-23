import fetchAPI from "@/services/http/fetchAPI";

export default async function getHomeCategories(): Promise<unknown> {
  try {
    const result = await fetchAPI("/home-categories");
    return result || [];
  } catch (err) {
    console.error("cat fetch error:", err);
    return [];
  }
}

