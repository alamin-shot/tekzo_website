import type { JsonRecord } from "@/types/json";
import type { TagPost } from "@/types/content";

export interface MainContainerProps {
  category: JsonRecord | undefined;
  post: JsonRecord;
  author: JsonRecord | undefined;
  seoData: JsonRecord | undefined;
  recentPosts: TagPost[];
  relatedPosts: TagPost[];
}
