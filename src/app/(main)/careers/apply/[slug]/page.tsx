import { getJobDetails } from "@/lib/api";
import Banner from "@/Components/ReuseableComponent/Banner";
import JobRichText from "@/Components/Careers/JobRichText";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { ParamsOnlyProps } from "@/types/route";
import { fieldsOf, rec } from "@/lib/json";
import { str } from "@/lib/render";
import { tagsOr } from "@/lib/seo/metadata";
import RightColumnSection from "@/app/(main)/careers/apply/[slug]/_components/RightColumnSection";

// ─── Dynamic SEO Metadata ─────────────────────────────────────────────────────
export async function generateMetadata({ params }: ParamsOnlyProps): Promise<Metadata> {
  const { slug } = await params;
  const job = await getJobDetails(slug);
  const seoData = rec(rec(job)?.seoData);

  if (!seoData) return {};

  const ogImage = str(seoData.ogImage) || "/loginPage/contact-about-bg.webp";

  return {
    title: str(seoData.title),
    description: str(seoData.description),
    keywords: tagsOr(seoData.tags, []),
    openGraph: {
      title: str(seoData.title),
      description: str(seoData.description),
      url: str(seoData.canonicalUrl),
      siteName: str(seoData.siteName),
      images: [{ url: ogImage, width: 1200, height: 630, alt: str(seoData.title) }],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: str(seoData.title),
      description: str(seoData.description),
      images: [ogImage],
    },
    alternates: {
      canonical: str(seoData.canonicalUrl),
    },
  };
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default async function JobDetails({ params }: ParamsOnlyProps) {
  const { slug } = await params;
  const job = await getJobDetails(slug);

  if (!job) return notFound();
  const j = fieldsOf(job);

  return (
    <div>
      <Banner
        image={"/loginPage/contact-about-bg.webp"}
        title={"apply to Tekzo"}
      />

      <main className="max-w-7xl mx-auto pt-4 lg:pt-16">
        <div className="lg:flex gap-8 lg:gap-16">
          {/* LEFT COLUMN: Description + Image */}
          <div className="lg:w-3/5 hidden lg:block">
            <div className="lg:mb-10">
              <h2 className="text-primary text-xl font-bold mb-6">
                Job Description
              </h2>
              <JobRichText items={j.description} className="" gap="space-y-4" />
            </div>

            <div className="aspect-5/3 overflow-hidden rounded-3xl hidden lg:block">
              {/* <Image
                src={imageSrc}
                alt={job.heading}
                height={3000}
                width={4000}
                className="w-full object-cover"
              /> */}
            </div>
          </div>

          {/* RIGHT COLUMN: Sidebar */}
          <RightColumnSection j={j} slug={slug} />
        </div>
      </main>
    </div>
  );
}
