import { cache } from "react";
import { unstable_cache } from "next/cache";
import { withoutArticleText } from "@/helpers/Blog/blogList.helpers";
import { setIf, dataOf, logFetchError } from "@/services/api/shared";
import fetchPublicAPI from "@/services/http/fetchPublicAPI";

// The API sends every post with its full article, pictures included: over the
// 2 MB Next keeps per request, so each visit downloaded it again. This keeps the
// list without the articles until the "blogs" tag is refreshed. Once the API
// leaves `content` out, a plain tagged fetch is enough.
const fetchBlogList = unstable_cache(
  async (endpoint: string): Promise<unknown> => withoutArticleText(dataOf(await fetchPublicAPI(endpoint, { cache: "no-store" })) ?? null),
  ["blog-list"],
  { tags: ["blogs"], revalidate: false },
);

export const getBlogs = cache(async (page?: unknown, perPage?: unknown): Promise<unknown> => {
  try {
    const query = new URLSearchParams();
    setIf(query, "page", page);
    setIf(query, "per_page", perPage);
    const qs = query.toString();
    const endpoint = qs ? `/blogs?${qs}` : "/blogs";
    return await fetchBlogList(endpoint);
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
