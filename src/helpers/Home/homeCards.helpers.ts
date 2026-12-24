import { isList, rec } from "@/lib/json";

/**
 * Only what a home category/brand card shows. The API sends about 200 of these
 * with banners, taglines and dates; everything passed to a client component is
 * also written into the page, before the hero image can load.
 * `imageKeys`: the image fields to try, first match wins.
 */
export function homeCards(list: unknown, imageKeys: string[]): unknown {
  if (!isList(list)) return list;
  return list.map((entry) => {
    const item = rec(entry);
    const imageKey = imageKeys.find((key) => item?.[key]);
    return { id: item?.id, slug: item?.slug, name: item?.name, logo: imageKey && item?.[imageKey] };
  });
}
