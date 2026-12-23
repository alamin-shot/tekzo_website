import Banner from "@/Components/ReuseableComponent/Banner";
import Breadcrumbs from "@/Components/ReuseableComponent/Breadcrumbs";
import ContactForm from "@/Components/Contact/ContactForm";
import PageDescription from "@/Components/ReuseableComponent/PageDescription";
import { getSeoPage, getSettings } from "@/lib/api";
import type { Metadata } from "next";
import { pageCanonical } from "@/lib/seo/jsonLd";
import { rec } from "@/lib/json";
import { str } from "@/lib/render";
import { tagsOr } from "@/lib/seo/metadata";
import InfoMapColumnSection from "@/app/(main)/contact-us/_components/InfoMapColumnSection";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSeoPage("contact-us");
  if (!seo) return {};
  // `seoData.x` on a truthy payload (a primitive has no fields, as before)
  const seoData = rec(seo);

  return {
    title: str(seoData?.title) || "Contact Us | TEKZO",
    description: str(seoData?.description) || "Get in touch with TEKZO for customer support, product inquiries, and warranty services.",
    keywords: tagsOr(seoData?.tags, []),
    openGraph: {
      title: str(seoData?.title) || "Contact Us | TEKZO",
      description: str(seoData?.description) || "Get in touch with TEKZO.",
      url: pageCanonical(seoData?.canonicalUrl, "/contact-us"),
      siteName: str(seoData?.siteName) || "TEKZO",
      images: [
        {
          url: str(seoData?.ogImage) || "/loginPage/contact-about-bg.webp",
          width: 1200,
          height: 630,
          alt: str(seoData?.title) || "Contact Us",
        },
      ],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: str(seoData?.title) || "Contact Us | TEKZO",
      description: str(seoData?.description),
      images: [{ url: str(seoData?.ogImage) || "/all-product-banner.webp", width: 1200, height: 630, alt: str(seoData?.title) }],
    },
    alternates: {
      canonical: pageCanonical(seoData?.canonicalUrl, "/contact-us"),
    },
  };
}

export default async function ContactPage() {
  const [settings, seo] = await Promise.all([getSettings(), getSeoPage("contact-us")]);
  const companySetting = rec(settings);
  const seoData = rec(seo);

  const phone = companySetting?.primary_phone_number || "+8801897-715222";
  const email = companySetting?.support_email || "support@tekzo.com.bd";
  const address = companySetting?.primary_address || "Dhaka, Bangladesh";
  const locationLink = companySetting?.location_link || "https://maps.google.com";

  return (
    <div>
      <Banner image={seoData?.banner || "/all-product-banner.webp"} title={seoData?.title || "Contact Us"} />

      <Breadcrumbs />
      <div className="container">
        <main className="py-4 lg:py-8 space-y-8 lg:space-y-12">
          {/* Header Introduction with Badge */}
          <div className="text-center max-w-3xl mx-auto pt-2">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight">Get In Touch</h1>
            <p className="text-gray-500 text-xs sm:text-base mt-3 leading-relaxed font-medium">
              Have a question about a product, need warranty assistance, or want to share feedback? Our team is always here to provide quick, helpful support.
            </p>
          </div>

          {/* Form & Detailed Info Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Form Column (2 Cols) */}
            <ContactForm />

            {/* Info & Map Column (1 Col) */}
            <InfoMapColumnSection
              address={address}
              phone={phone}
              email={email}
              locationLink={locationLink}
            />
          </div>
        </main>
      </div>
      {/* Page Description Section */}
      <PageDescription title="Learn More About TEKZO Customer Support" description={seoData?.description} />
    </div>
  );
}
