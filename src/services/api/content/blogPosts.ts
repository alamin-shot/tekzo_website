import { cache } from "react";
import { failPage } from "@/services/api/pageFailure";
import fetchPublicAPI from "@/services/http/fetchPublicAPI";
import { dataOf, logFetchError } from "@/services/api/shared";

// ---------- News / blogs / reels ----------

export const getNews = cache(async (): Promise<unknown> => {
  try {
    const result = await fetchPublicAPI("/news", {
      tags: ["news"],
      revalidate: false,
    });
    return dataOf(result) ?? null;
  } catch (err) {
    logFetchError("News Fetch Error:", err);
    return null;
  }
});

export const getBlogBySlug = cache(async (slug: unknown): Promise<unknown> => {
  try {
    const result = await fetchPublicAPI(`/blogs/${slug}`, {
      tags: ["blogs", `blog-${slug}`],
      revalidate: false,
    });
    return dataOf(result) ?? null;
  } catch (err) {
    logFetchError("Blog By Slug Fetch Error:", err);
    failPage(err);
    return null;
  }
});

export const getBlogsByTag = cache(async (slug: unknown, page?: unknown): Promise<unknown> => {
  try {
    const endpoint = page ? `/blog-tags/${slug}?page=${page}` : `/blog-tags/${slug}`;
    const result = await fetchPublicAPI(endpoint, {
      tags: ["blogs", `blog-${slug}`],
      revalidate: false,
    });
    return dataOf(result) ?? null;
  } catch (err) {
    logFetchError("Blogs By Tag Fetch Error:", err);
    failPage(err);
    return null;
  }
});

export const getReels = cache(async (): Promise<unknown> => {
  try {
    const result = await fetchPublicAPI("/reels-videos", {
      tags: ["reels-video"],
      revalidate: false,
    });
    return dataOf(result) ?? [];
  } catch (err) {
    logFetchError("Reels Fetch Error:", err);
    return [];
  }
});
