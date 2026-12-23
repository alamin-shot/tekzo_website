import { cache } from "react";
import { setIf, dataOf, logFetchError } from "@/services/api/shared";
import fetchPublicAPI from "@/services/http/fetchPublicAPI";

export const getBlogs = cache(async (page?: unknown, perPage?: unknown): Promise<unknown> => {
  try {
    const query = new URLSearchParams();
    setIf(query, "page", page);
    setIf(query, "per_page", perPage);
    const qs = query.toString();
    const endpoint = qs ? `/blogs?${qs}` : "/blogs";
    const result = await fetchPublicAPI(endpoint, {
      tags: ["blogs"],
      revalidate: false,
    });
    return dataOf(result) ?? null;
  } catch (err) {
    logFetchError("Blogs Fetch Error:", err);
    return null;
  }
});

export const getFeaturedBlog = cache(async (): Promise<unknown> => {
  try {
    const result = await fetchPublicAPI("/featured-blogs", {
      tags: ["blogs"],
      revalidate: false,
    });
    return dataOf(result) ?? null;
  } catch (err) {
    logFetchError("Featured Blog Fetch Error:", err);
    return null;
  }
});

export const getRecentBlogs = cache(async (): Promise<unknown> => {
  try {
    const result = await fetchPublicAPI("/recent-blogs", {
      tags: ["blogs"],
      revalidate: false,
    });
    return dataOf(result) ?? [];
  } catch (err) {
    logFetchError("Recent Blogs Fetch Error:", err);
    return [];
  }
});

export const getPopularBlogs = cache(async (): Promise<unknown> => {
  try {
    const result = await fetchPublicAPI("/popular-blogs", {
      tags: ["blogs"],
      revalidate: false,
    });
    return dataOf(result) ?? [];
  } catch (err) {
    logFetchError("Popular Blogs Fetch Error:", err);
    return [];
  }
});

export const getTrendingBlogs = cache(async (): Promise<unknown> => {
  try {
    const result = await fetchPublicAPI("/trending-blogs", {
      tags: ["blogs"],
      revalidate: false,
    });
    return dataOf(result) ?? [];
  } catch (err) {
    logFetchError("Trending Blogs Fetch Error:", err);
    return [];
  }
});
