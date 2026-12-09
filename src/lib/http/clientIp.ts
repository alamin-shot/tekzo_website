// The visitor's IP, read from the headers of the request this server is
// handling. The API rate-limits OTP, order tracking and other guest writes per
// visitor; without this every call reaches it from this server's own IP, so
// all visitors would share one limit. The API trusts the forwarded value only
// together with a valid X-Internal-Token.
//
// tekzo.com.bd sits behind Cloudflare, which sets cf-connecting-ip; nginx
// sets x-real-ip to its peer address.
export const CLIENT_IP_HEADER = "X-Client-IP";

export function clientIpOf(headers: Headers): string | null {
  const ip =
    headers.get("cf-connecting-ip") ||
    headers.get("x-real-ip") ||
    headers.get("x-forwarded-for")?.split(",")[0];

  return ip?.trim() || null;
}
