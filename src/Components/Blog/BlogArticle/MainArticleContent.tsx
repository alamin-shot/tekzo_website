import { formatHtml } from "@/helpers/formatHtml";
import { lengthOpt, mapList, fieldsOf } from "@/lib/json";
import Link from "next/link";
import { idKey, nodeOf, keyFrom } from "@/lib/render";
import ShareButtons from "@/Components/Blog/ShareButtons";
import PostCard from "@/Components/Blog/PostCard";
import type { JsonRecord } from "@/types/json";
import type { TagPost } from "@/types/content";

interface MainArticleContentProps {
  post: JsonRecord;
  seoData: JsonRecord | undefined;
  recentPosts: TagPost[];
}

export default function MainArticleContent({ post, seoData, recentPosts }: MainArticleContentProps) {
  return (
    <article className="mx-auto max-w-6xl">
      <div className="grid gap-10 lg:gap-12 lg:grid-cols-[1fr_320px]">
        {/* Article Content */}
        <div className="min-w-0">
          <div className="prose prose-base sm:prose-lg max-w-none prose-headings:font-extrabold prose-headings:text-stone-900 prose-h2:mb-4 prose-h2:mt-10 prose-h2:text-2xl sm:prose-h2:text-3xl prose-h3:mb-3 prose-h3:mt-8 prose-h3:text-xl sm:prose-h3:text-2xl prose-p:leading-relaxed prose-p:text-stone-700 prose-blockquote:border-l-4 prose-blockquote:border-secondary prose-blockquote:bg-dark prose-blockquote:py-4 prose-blockquote:pl-6 prose-blockquote:pr-4 prose-blockquote:not-italic prose-blockquote:rounded-r-2xl prose-blockquote:text-stone-800 prose-strong:text-stone-900 prose-img:rounded-2xl prose-img:shadow-md rendered-html">
            <div dangerouslySetInnerHTML={{ __html: formatHtml(post.content || "") }} />
          </div>

          {/* Tags */}
          {/* (`x?.length > 0` applies ToNumber to the length, as Number() does) */}
          {Number(lengthOpt(post.tags)) > 0 && (
            <div className="mt-10 border-t border-stone-200/80 pt-8">
              <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-stone-500">Tagged In</h3>
              <div className="flex flex-wrap gap-2">
                {mapList(post.tags, (tag) => (
                  <Link
                    key={idKey(tag)}
                    href={`/tags/${String(fieldsOf(tag).slug)}`}
                    className="rounded-full bg-dark border border-stone-200/80 px-4 py-1.5 text-xs sm:text-sm font-semibold text-stone-700 transition-all hover:bg-secondary hover:text-white shadow-xs"
                  >
                    #{nodeOf(fieldsOf(tag).name)}
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Share Section */}
          <div className="mt-8 rounded-2xl sm:rounded-3xl border border-stone-200/80 bg-dark p-6 lg:p-8 shadow-xs">
            <h3 className="mb-4 text-base sm:text-lg font-bold text-stone-900">Share this article</h3>
            <ShareButtons url={seoData?.canonical} title={post.title} />
          </div>
        </div>

        {/* Sidebar */}
        <aside className="lg:sticky lg:top-8 lg:h-fit">
          {recentPosts.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-lg font-extrabold text-stone-900 flex items-center gap-2">
                <span className="w-1.5 h-5 bg-secondary rounded-full inline-block" />
                Recent Posts
              </h3>
              <div className="rounded-2xl lg:rounded-3xl bg-dark p-4 sm:p-5 shadow-xs border border-stone-200/80 divide-y divide-stone-200/60">
                {recentPosts.map((recentPost) => (
                  <PostCard key={keyFrom(recentPost.slug)} post={recentPost} variant="list" />
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>
    </article>
  );
}
