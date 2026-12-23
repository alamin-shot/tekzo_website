import Image from "next/image";
import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";
import GradeBadge from "./GradeBadge";
import { Calendar } from "lucide-react";
import type { PostCardProps } from "@/types/props/content";
import { rec } from "@/lib/json";
import { nodeOf, str } from "@/lib/render";
import { formatPostDate } from "@/helpers/formatPostDate";
import { mediaSrc } from "@/helpers/media";
import ImageContainer from "@/Components/Blog/PostCard/ImageContainer";
import ContentContainer from "@/Components/Blog/PostCard/ContentContainer";
import ReadSection from "@/Components/Blog/PostCard/ReadSection";

export default function PostCard({ post, variant = "grid" }: PostCardProps) {
  if (!post) return null;
  // `post.x` on a truthy value (a primitive has no fields, as before)
  const p = rec(post);
  const href = `/blog/${String(p?.slug)}`;
  const formattedDate = formatPostDate(p?.date);

  if (variant === "featured") {
    return (
      <article className="group relative overflow-hidden rounded-3xl lg:rounded-[36px] bg-dark border border-stone-200/80 p-6 sm:p-8 lg:p-10 shadow-md hover:shadow-xl transition-all duration-500">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          {/* Image Container */}
          <ImageContainer p={p} />

          {/* Content Container */}
          <ContentContainer p={p} href={href} formattedDate={formattedDate} />
        </div>
      </article>
    );
  }

  if (variant === "list") {
    return (
      <article className="group flex items-start gap-4 py-3 first:pt-0 last:pb-0 hover:bg-stone-200/40 rounded-xl p-2 transition-colors duration-200 cursor-pointer">
        <div className="relative h-16 w-16 sm:h-20 sm:w-20 shrink-0 overflow-hidden rounded-xl border border-stone-200/60 shadow-xs">
          <Image
            src={mediaSrc(p?.image || "/blog.jpeg")}
            alt={str(p?.title || "Blog Post") ?? ""}
            fill
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
            sizes="80px"
          />
        </div>
        <div className="min-w-0 flex-1 space-y-1">
          <GradeBadge category={p?.category} />
          <h3 className="text-xs sm:text-sm font-bold leading-snug text-stone-900 line-clamp-2 group-hover:text-secondary transition-colors">
            <PreFetchLink href={href}>
              {nodeOf(p?.title)}
            </PreFetchLink>
          </h3>
          {nodeOf(formattedDate && (
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-stone-400">
              <Calendar className="w-3 h-3 text-stone-400" />
              <time dateTime={str(p?.date)}>{nodeOf(formattedDate)}</time>
            </div>
          ))}
        </div>
      </article>
    );
  }

  // Grid variant (default)
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl lg:rounded-3xl bg-dark border border-stone-200/80 shadow-xs hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 cursor-pointer h-full">
      <div className="relative aspect-[16/10] overflow-hidden bg-stone-100">
        <Image
          src={mediaSrc(p?.image || "/blog.jpeg")}
          alt={str(p?.title || "Blog Post") ?? ""}
          fill
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        <div className="absolute top-3 left-3">
          <GradeBadge category={p?.category} />
        </div>
      </div>
      <ReadSection href={href} p={p} formattedDate={formattedDate} />
    </article>
  );
}
