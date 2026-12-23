import { keyFrom } from "@/lib/render";
import { fieldsOf, rec } from "@/lib/json";
import type { TagPost, BlogListPost } from "@/types/content";

// `post.slug` as a key: throws for a null post (toPost returns null for a falsy blog), as before.
export const slugKey = (post: unknown): string | undefined => keyFrom(fieldsOf(post).slug);

// API returns category/author as objects and published_at as a display string —
// PostCard/GradeBadge expect flat string props (category, author) and a date.
export function toPost(entry: unknown): TagPost | null {
  if (!entry) return null;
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

export function toAllPost(entry: unknown): BlogListPost | null {
  if (!entry) return null;
  const blog = fieldsOf(entry);
  return {
    slug: blog.slug,
    title: blog.title,
    excerpt: blog.excerpt,
    image: blog.thumbnail,
    date: blog.published_at,
    readingTime: blog.reading_time,
    category: rec(blog.category)?.name,
    author: rec(blog.author)?.name,
  };
}
