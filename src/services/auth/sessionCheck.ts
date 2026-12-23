import { SESSION_CHECK_TIMEOUT_MS, withReadTimeout } from "@/lib/http/readTimeout";

const INTERNAL_API_TOKEN = process.env.INTERNAL_API_TOKEN;

/** Used by src/proxy.ts to check that a dashboard visitor's token still works. */
export const fetchProfileWithToken = (token: string): Promise<Response> =>
    withReadTimeout(
        fetch(`${process.env.NEXT_PUBLIC_API_URL}/customer/profile`, {
            headers: {
                Authorization: `Bearer ${token}`,
                Accept: 'application/json',
                ...(INTERNAL_API_TOKEN && { 'X-Internal-Token': INTERNAL_API_TOKEN }),
            },
        }),
        SESSION_CHECK_TIMEOUT_MS,
    );
