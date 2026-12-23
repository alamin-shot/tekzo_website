import { SectionHeading } from "@/Components/Blog/BlogContent/SectionHeading";
import AllPostsCard from "@/Components/Blog/AllPostsCard";
import { slugKey } from "@/Components/Blog/BlogContent/blogContent.helpers";
import Pagination from "@/Components/Shop/Pagination";
import PostCard from "@/Components/Blog/PostCard";
import type { BlogListPost, TagPost } from "@/types/content";

interface AllPostsListProps {
  posts: (BlogListPost | null)[];
  allPostsPagination: unknown;
  currentPage: number;
  popular: (TagPost | null)[];
  trending: (TagPost | null)[];
}

export default function AllPostsList({ posts, allPostsPagination, currentPage, popular, trending }: AllPostsListProps) {
  return (
    <div className="pt-4 grid gap-10 lg:gap-12 lg:grid-cols-[1fr_360px]">
      {/* All Posts Section — every post, paginated */}
      {posts.length > 0 && (
        <section aria-labelledby="all-posts-heading" className="space-y-6">
          <SectionHeading id="all-posts-heading" eyebrow="The full archive">
            All Posts
          </SectionHeading>
          <div className="grid gap-5 grid-cols-1 sm:grid-cols-2">
            {posts.map((post) => (
              <AllPostsCard key={slugKey(post)} post={post} />
            ))}
          </div>
          <div className="pt-4">
            <Pagination
              shopProducts={{ pagination: allPostsPagination }}
              currentPage={currentPage}
            />
          </div>
        </section>
      )}

      {/* Popular & Trending Sidebar */}
      <aside className="lg:relative">
        <div className="flex flex-col gap-8 lg:sticky lg:top-8">
          {popular.length > 0 && (
            <section aria-labelledby="popular-heading">
              <SectionHeading id="popular-heading" eyebrow="Reader favorites">
                Popular Posts
              </SectionHeading>
              <div className="rounded-2xl lg:rounded-3xl bg-dark p-4 sm:p-5 shadow-xs border border-stone-200/80 divide-y divide-stone-200/60">
                {popular.map((post) => (
                  <PostCard key={slugKey(post)} post={post} variant="list" />
                ))}
              </div>
            </section>
          )}

          {trending.length > 0 && (
            <section aria-labelledby="trending-heading">
              <SectionHeading id="trending-heading" eyebrow="Hot Topics">
                Trending Posts
              </SectionHeading>
              <div className="rounded-2xl lg:rounded-3xl bg-dark p-4 sm:p-5 shadow-xs border border-stone-200/80 divide-y divide-stone-200/60">
                {trending.map((post) => (
                  <PostCard key={slugKey(post)} post={post} variant="list" />
                ))}
              </div>
            </section>
          )}
        </div>
      </aside>
    </div>
  );
}
