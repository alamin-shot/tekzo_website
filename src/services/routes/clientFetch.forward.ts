import { NextResponse } from "next/server";
import { isReadRequest, withReadTimeout } from "@/lib/http/readTimeout";
import { rec } from "@/lib/json";

const READ_FAILED = "We can't reach our service right now. Please try again in a moment.";
// The API may have finished the work even though its answer never arrived, so
// this must not invite the customer to simply place the order again.
const WRITE_UNCONFIRMED = "We couldn't confirm that this went through. Please check before trying again, or call us.";

/**
 * Sends one request to the API and passes its JSON answer back. Reads are given
 * up after a while; writes always wait for the API. When there is no usable
 * answer (API down, or an HTML error page) the browser still gets JSON with a
 * message a customer can understand.
 */
export async function forwardToApi(url: string, init: RequestInit & { method: string }): Promise<NextResponse> {
  const isRead = isReadRequest(init.method);
  const message = isRead ? READ_FAILED : WRITE_UNCONFIRMED;

  let response: Response;
  try {
    const request = fetch(url, init);
    response = await (isRead ? withReadTimeout(request) : request);
  } catch (error) {
    console.error(`client-fetch ${init.method} failed:`, rec(error)?.name ?? "unknown error");
    return NextResponse.json({ message }, { status: rec(error)?.name === "TimeoutError" ? 504 : 502 });
  }

  try {
    const data: unknown = await response.json();
    return NextResponse.json(data, { status: response.status });
  } catch {
    return NextResponse.json({ message }, { status: response.ok ? 502 : response.status });
  }
}
