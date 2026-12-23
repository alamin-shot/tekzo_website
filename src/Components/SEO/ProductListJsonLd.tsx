import type { ProductListJsonLdProps } from "@/types/props/layout";
import { SITE_URL, serializeJsonLd } from "@/lib/seo/jsonLd";
import { isList } from "@/lib/json";
import { MAX_ITEMS } from "@/Components/SEO/ProductListJsonLd/productListJsonLd.data";
import {
  toProductNode,
  isNode
} from "@/Components/SEO/ProductListJsonLd/productListJsonLd.helpers";

/**
 * Content schema for a product listing page: CollectionPage -> ItemList ->
 * Product nodes, all top-level in one @graph (linked by @id) so tools that
 * only read top-level @type values see the Product content type.
 *
 * Only pass products that are actually rendered on the page.
 *
 * @param products     array of listing items (API shape)
 * @param path         this page's path, e.g. "/shop" or "/categories/iphone"
 * @param name         page name (CollectionPage.name)
 * @param listName     ItemList name, defaults to `name`
 * @param description  optional page description
 * @param productPath  URL prefix for items, "/product" (default) or "/used-device/product"
 */
export default function ProductListJsonLd({ products, path, name, listName, description, productPath = "/product" }: ProductListJsonLdProps) {
  const nodes = (isList(products) ? products : [])
    .map((p) => toProductNode(p, productPath))
    .filter(isNode)
    // the same product can appear twice (variants) — keep one node per @id
    .filter((n, i, arr) => arr.findIndex((m) => m["@id"] === n["@id"]) === i)
    .slice(0, MAX_ITEMS);

  if (!nodes.length) return null;

  const pageUrl = path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;
  const pageId = `${pageUrl.replace(/\/$/, "")}/#webpage`;
  const listId = `${pageUrl.replace(/\/$/, "")}/#itemlist`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": pageId,
        url: pageUrl,
        ...(name ? { name } : {}),
        ...(description ? { description } : {}),
        isPartOf: { "@id": `${SITE_URL}/#website` },
        publisher: { "@id": `${SITE_URL}/#organization` },
        mainEntity: { "@id": listId },
      },
      {
        "@type": "ItemList",
        "@id": listId,
        ...(listName || name ? { name: listName || name } : {}),
        numberOfItems: nodes.length,
        itemListElement: nodes.map((node, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: node.url,
          item: { "@id": node["@id"] },
        })),
      },
      ...nodes,
    ],
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />;
}
