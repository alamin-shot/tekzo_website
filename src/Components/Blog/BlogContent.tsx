import PostCard from "./PostCard";
import type { BlogContentProps } from "@/types/props/content";
import { mapList } from "@/lib/json";
import {
  slugKey,
  toPost,
  toAllPost,
} from "@/Components/Blog/BlogContent/blogContent.helpers";
import { SectionHeading } from "@/Components/Blog/BlogContent/SectionHeading";
import AllPostsList from "@/Components/Blog/BlogContent/AllPostsList";

export default function BlogContent({
  featured,
  recentPosts = [],
  popularPosts = [],
  trendingPosts = [],
  allPosts = [],
  allPostsPagination,
  currentPage = 1,
}: BlogContentProps) {
  const featuredPost = toPost(featured);
  const gridPosts = mapList(recentPosts, (blog) => toPost(blog));
  const popular = mapList(popularPosts, (blog) => toPost(blog));
  const trending = mapList(trendingPosts, (blog) => toPost(blog));
  const posts = mapList(allPosts, (blog) => toAllPost(blog));

  return (
    <div className="my-mt">
      <main className="space-y-12 sm:space-y-16">
        {/* Featured Section */}
        {featuredPost && (
          <section aria-labelledby="featured-heading">
            <PostCard post={featuredPost} variant="featured" />
          </section>
        )}

        {/* Recent Posts Section */}
        {gridPosts.length > 0 && (
          <section aria-labelledby="recent-heading">
            <SectionHeading id="recent-heading" eyebrow="Fresh off the press">
              Recent Posts
            </SectionHeading>
            <div className="grid gap-5 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
              {gridPosts.map((post) => (
                <PostCard key={slugKey(post)} post={post} variant="grid" />
              ))}
            </div>
          </section>
        )}

        {/* All Posts (main) + Popular/Trending sidebar */}
        <AllPostsList
          posts={posts}
          allPostsPagination={allPostsPagination}
          currentPage={currentPage}
          popular={popular}
          trending={trending}
        />
      </main>
    </div>
  );
}
