import { rec } from "@/lib/json";

export async function getOutlet(slug: string): Promise<unknown> {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/outlets/${slug}/detail`,
      {
        headers: {
          Accept: "application/json",
          ...(process.env.INTERNAL_API_TOKEN && { "X-Internal-Token": process.env.INTERNAL_API_TOKEN }),
        },
        next: { revalidate: 3600 },
      },
    );
    if (!res.ok) return null;
    const json: unknown = await res.json();
    return rec(json)?.data ?? null;
  } catch (e) {
    console.error("Failed to fetch outlet detail", e);
    return null;
  }
}
