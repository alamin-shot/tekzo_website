import { notFound } from "next/navigation";
import Banner from "@/Components/ReuseableComponent/Banner";
import BreadcrumbJsonLd from "@/Components/SEO/BreadcrumbJsonLd";
import { getBlogBySlug, getRecentBlogs } from "@/services/api";
import { SITE_URL, absoluteUrl, serializeJsonLd, toIsoDate } from "@/lib/seo/jsonLd";
import type { ParamsOnlyProps } from "@/types/route";
import { fieldsOf, filterList, mapList, rec } from "@/lib/json";
import { toRelatedPost } from "@/helpers/Blog/BlogArticle/blogArticle.helpers";
import MainContainer from "@/Components/Blog/BlogArticle/MainContainer";
export { generateMetadata } from "@/services/metadata/blogPost.metadata";

export default async function BlogDetailsPage({ params }: ParamsOnlyProps) {
  const { slug } = await params;
  const [data, recentBlogs] = await Promise.all([getBlogBySlug(slug), getRecentBlogs()]);

  if (!data) notFound();
  // `post.x` on a truthy payload (a primitive has no fields, as before)
  const post = fieldsOf(data);
  const author = rec(post.author);
  const category = rec(post.category);
  const seoData = rec(post.seoData);

  const relatedPosts = mapList(post.related_blogs ?? [], (blog) => toRelatedPost(blog));
  const recentPosts = filterList(recentBlogs, (b) => fieldsOf(b).slug !== slug)
    .slice(0, 4)
    .map((blog) => toRelatedPost(blog));

  // AI Schema Injection
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": post.title,
    "url": seoData?.canonical || `${SITE_URL}/blog/${slug}`,
    "mainEntityOfPage": seoData?.canonical || `${SITE_URL}/blog/${slug}`,
    "image": absoluteUrl(post.banner || post.thumbnail || "/blog.jpeg"),
    // published_at can be a display string; toIsoDate() drops unparseable values
    "datePublished": toIsoDate(post.published_at),
    "dateModified": toIsoDate(post.updated_at) || toIsoDate(post.published_at),
    "author": {
      "@type": "Person",
      "name": author?.name || "TEKZO Editorial Team",
      "url": absoluteUrl(author?.profile_url) || `${SITE_URL}/about-us`,
    },
    "publisher": {
      "@type": "Organization",
      "name": "TEKZO",
      "logo": {
        "@type": "ImageObject",
        "url": `${SITE_URL}/nav-logo.png`
      }
    }
  };

  return (
    <div className="">
      {/* AI Schema Script */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleSchema) }}
      />

      <BreadcrumbJsonLd items={[{ name: "Blog", path: "/blog" }, { name: post.title, path: `/blog/${slug}` }]} />

      {/* Page Banner */}
      <Banner image={"/loginPage/contact-about-bg.webp"} title={"Blog Details"} />

      {/* Main Container */}
      <MainContainer
        category={category}
        post={post}
        author={author}
        seoData={seoData}
        recentPosts={recentPosts}
        relatedPosts={relatedPosts}
      />
    </div>
  );
}
