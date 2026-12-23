import type { ReactNode } from "react";

/** Components/Description/*PageDesc wrappers around PageDescription. */
export type PageDescWrapperProps = {
  pageDescription?: unknown;
  title?: string;
};

/** Pages that pass a /seo-page payload down to a client view. */
export type SeoDataProps = {
  seoData?: unknown;
};

export type BusinessRegisterFormHeaderProps = {
  title: string;
};

export type ChildrenProps = {
  children?: ReactNode;
};

/** Blog/GradeBadge: `category` is a raw API value. */
export type GradeBadgeProps = {
  category?: unknown;
  variant?: "default" | "light";
};

/** Blog/PostCard: a mapped post (fields stay raw API values); null renders nothing. */
export type PostCardProps = {
  post: unknown;
  variant?: "grid" | "featured" | "list";
};

/** Blog/BlogContent: raw /blogs sections; pagination is the raw `allPosts` pagination. */
export type BlogContentProps = {
  featured?: unknown;
  recentPosts?: unknown;
  popularPosts?: unknown;
  trendingPosts?: unknown;
  allPosts?: unknown;
  allPostsPagination?: unknown;
  currentPage?: number;
};

/** BlogContent's local section heading. */
export type BlogSectionHeadingProps = {
  id: string;
  eyebrow?: string;
  children?: ReactNode;
};

/** Blog/ShareButtons: values are encoded / copied as given (ToString). */
export type ShareButtonsProps = {
  url?: unknown;
  title?: unknown;
};
