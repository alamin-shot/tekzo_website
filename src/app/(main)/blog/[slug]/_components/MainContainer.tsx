import { nodeOf, str } from "@/lib/render";
import GradeBadge from "@/Components/Blog/GradeBadge";
import Image from "next/image";
import { mediaSrc } from "@/lib/media";
import { getInitials } from "@/app/(main)/blog/[slug]/_components/page.helpers";
import { toIsoDate } from "@/lib/seo/jsonLd";
import MainArticleContent from "@/app/(main)/blog/[slug]/_components/MainArticleContent";
import PageDescription from "@/Components/ReuseableComponent/PageDescription";
import type { MainContainerProps } from "@/app/(main)/blog/[slug]/_components/MainContainer/mainContainer.types";
import RelatedPostsList from "@/app/(main)/blog/[slug]/_components/MainContainer/RelatedPostsList";

export default function MainContainer({ category, post, author, seoData, recentPosts, relatedPosts }: MainContainerProps) {
  return (
    <main className="my-mt">
      {/* Post Title Section */}
      <div className="mx-auto max-w-5xl text-center space-y-4 mb-8">
        {nodeOf(category?.name && (
          <div className="flex justify-center">
            <GradeBadge category={category.name} />
          </div>
        ))}
        <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-stone-900 leading-tight tracking-tight">{nodeOf(post.title)}</h1>
        <div className="flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm text-stone-500 font-medium">
          {nodeOf(author?.name && (
            <div className="flex items-center gap-2">
              {author.avatar ? (
                <Image src={mediaSrc(author.avatar)} alt={str(author.name) ?? ""} width={32} height={32} className="h-8 w-8 rounded-full object-cover border border-stone-200" />
              ) : (
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-xs font-bold text-white shadow-xs">{getInitials(author.name)}</div>
              )}
              <span className="font-semibold text-stone-800">{nodeOf(author.name)}</span>
            </div>
          ))}
          {nodeOf(author?.name && post.published_at && <span className="text-stone-300">•</span>)}
          {nodeOf(post.published_at && <time dateTime={toIsoDate(post.published_at)}>{nodeOf(post.published_at)}</time>)}
          {nodeOf(post.reading_time && <span className="text-stone-300">•</span>)}
          {nodeOf(post.reading_time && <span>{nodeOf(post.reading_time)} min read</span>)}
        </div>
      </div>

      {/* Featured Main Image */}
      <div className="mx-auto max-w-6xl mb-12">
        <div className="relative aspect-[16/9] sm:aspect-[21/9] overflow-hidden rounded-2xl sm:rounded-3xl border border-stone-200/80 shadow-lg">
          <Image src={mediaSrc(post.banner || post.thumbnail || "/blog.jpeg")} alt={str(post.title) ?? ""} fill className="object-cover" priority fetchPriority="high" sizes="(max-width: 1280px) 100vw, 1280px" />
        </div>
      </div>

      {/* Main Article Content & Sidebar */}
      <MainArticleContent post={post} seoData={seoData} recentPosts={recentPosts} />

      {/* Related Posts Section */}
      {relatedPosts.length > 0 && (
        <RelatedPostsList category={category} relatedPosts={relatedPosts} />
      )}

      {/* Page Description Section */}
      <div className="mx-auto max-w-6xl px-4 mt-8">
        <PageDescription
          title={`Learn More About ${String(post.title)}`}
          description={post.excerpt || seoData?.description}
        />
      </div>
    </main>
  );
}
