import type { Metadata } from "next";
import type { ParamsOnlyProps } from "@/types/route";
import { rec } from "@/lib/json";
import { capitalize, formatOutletTime } from "@/helpers/outletFormat";
import { str } from "@/lib/render";
import { SITE_URL } from "@/lib/seo/jsonLd";
import { getOutlet } from "@/services/api/outletDetail";

/** Outlet pages had no title of their own: all showed the homepage's. */
export async function generateMetadata({ params }: ParamsOnlyProps): Promise<Metadata> {
  const { id } = await params;
  const outlet = rec(await getOutlet(id));
  const name = str(outlet?.name);
  if (!name) return {};

  const title = `${name} Outlet: Address & Opening Hours`;
  const hours = outlet?.opens && outlet.closes ? ` Open ${formatOutletTime(outlet.opens)} to ${formatOutletTime(outlet.closes)}.` : "";
  const closed = str(outlet?.close_day) ? ` Closed on ${capitalize(outlet?.close_day)}.` : "";
  const description = `Visit the TEKZO outlet ${name}${outlet?.address ? ` at ${String(outlet.address)}` : ""}.${hours}${closed}`;
  const url = `${SITE_URL}/outlets/${id}`;
  const images = str(outlet?.image) ? [{ url: String(outlet?.image), alt: name }] : [];

  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, siteName: "TEKZO", type: "website", images } };
}
