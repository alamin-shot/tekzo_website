import { isList, isRecord } from "@/lib/json";

/** A page of posts without the article texts, which only the article page shows. */
export function withoutArticleText(page: unknown): unknown {
  if (isList(page)) return page.map(withoutText);
  if (isRecord(page) && isList(page.data)) return { ...page, data: page.data.map(withoutText) };
  return page;
}

function withoutText(post: unknown): unknown {
  if (!isRecord(post)) return post;
  const { content: _content, ...rest } = post;
  return rest;
}
