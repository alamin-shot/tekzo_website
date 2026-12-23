import { requireString, fieldsOf, rec } from "@/lib/json";
import type { TagPost } from "@/types/content";

// User model has no avatar field yet — first + last letter of the name
// stands in until one exists.
// (`name?.trim()` threw for a non-string name; kept)
export function getInitials(name: unknown): string {
  const trimmed = name === null || name === undefined ? undefined : requireString(name).trim();
  if (!trimmed) return "";
  const first = trimmed.charAt(0);
  const last = trimmed.charAt(trimmed.length - 1);
  return (first + last).toUpperCase();
}

// `blog.slug` etc. — throws for a null blog, as before.
export function toRelatedPost(entry: unknown): TagPost {
  const blog = fieldsOf(entry);
  return {
    slug: blog.slug,
    title: blog.title,
    excerpt: blog.excerpt,
    image: blog.thumbnail,
    category: rec(blog.category)?.name,
    author: rec(blog.author)?.name,
    date: blog.published_at,
  };
}
