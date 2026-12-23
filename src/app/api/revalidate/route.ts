import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { fieldsOf } from "@/lib/json";
import { SECRET } from "@/app/api/revalidate/route/route.data";
import { flushApiResponseCache } from "@/app/api/revalidate/route/route.helpers";
import { catalogHandlers } from "@/app/api/revalidate/route/catalog.handlers";
import { contentHandlers } from "@/app/api/revalidate/route/content.handlers";
import { revalidatePageSeo } from "@/app/api/revalidate/route/seo.handler";
import type { RevalidateHandler } from "@/app/api/revalidate/route/route.types";

const HANDLERS: Record<string, RevalidateHandler> = {
  ...catalogHandlers,
  ...contentHandlers,
  "page-seo": revalidatePageSeo,
};

export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    const payload: unknown = await request.json();
    const { secret, type, slug } = fieldsOf(payload);

    if (!SECRET || secret !== SECRET) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    await flushApiResponseCache();

    // সব slug lowercase — case mismatch (Earbuds vs earbuds) এখানেই fix
    //const slug = rawSlug?.toLowerCase();

    // own string keys only: anything else is an unknown type
    const handler = typeof type === "string" && Object.hasOwn(HANDLERS, type) ? HANDLERS[type] : undefined;
    if (!handler) return NextResponse.json({ message: `Unknown type: ${type}` }, { status: 400 });

    const failure = handler(slug);
    if (failure) return failure;

    return NextResponse.json({ revalidated: true, type, slug: slug ?? null });
  } catch (err) {
    console.error("Revalidation error:", err);
    return NextResponse.json({ message: "Invalid request" }, { status: 400 });
  }
}