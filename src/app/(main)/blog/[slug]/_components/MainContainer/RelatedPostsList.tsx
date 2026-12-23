import { nodeOf, keyFrom } from "@/lib/render";
import PostCard from "@/Components/Blog/PostCard";
import Link from "next/link";
import type { JsonRecord } from "@/types/json";
import type { TagPost } from "@/types/content";

interface RelatedPostsListProps {
  category: JsonRecord | undefined;
  relatedPosts: TagPost[];
}

export default function RelatedPostsList({ category, relatedPosts }: RelatedPostsListProps) {
  return (
    <section className="mt-16 py-12 lg:py-16 border-t border-stone-200/80">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-stone-900">Related Articles</h2>
          <p className="text-sm sm:text-base text-stone-600 font-medium">More insights from {nodeOf(category?.name || "this category")}</p>
        </div>

        <div className="grid gap-5 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {relatedPosts.map((relatedPost) => (
            <PostCard key={keyFrom(relatedPost.slug)} post={relatedPost} variant="grid" />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2.5 rounded-full bg-secondary hover:bg-secondary/90 px-8 py-4 text-sm font-bold uppercase tracking-wider text-white shadow-md shadow-secondary/20 transition-all hover:-translate-y-0.5"
          >
            <span>View All Articles</span>
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
