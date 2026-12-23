import type { NextResponse } from "next/server";

/** Clears everything one content type can appear on. A returned response is sent as-is. */
export type RevalidateHandler = (slug: unknown) => NextResponse | void;
