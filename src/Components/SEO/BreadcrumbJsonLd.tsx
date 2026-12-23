import { breadcrumbList, type Crumb } from "@/lib/seo/breadcrumbs";
import { serializeJsonLd } from "@/lib/seo/jsonLd";

/** Lets Google show "Home > Chargers > ..." under a result. Give the same trail the page shows, without Home. */
export default function BreadcrumbJsonLd({ items }: { items: Crumb[] }) {
  const jsonLd = breadcrumbList(items);
  if (!jsonLd) return null;
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />;
}
