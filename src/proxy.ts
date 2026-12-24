import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { fetchProfileWithToken } from "@/services/auth/sessionCheck";
import { resolveLegacyImage } from "@/lib/proxy/legacyImages";
import { resolveLegacyRedirect } from "@/lib/proxy/legacyRedirects";
import { OPTIMIZED_IMAGE_PATH, serveOptimizedImage } from "@/lib/proxy/optimizedImages";

const PROTECTED_ROUTES = ['/dashboard'];
const PUBLIC_ROUTES = ['/login', '/register'];

export async function proxy(request: NextRequest): Promise<NextResponse> {
    const { pathname, search, searchParams } = request.nextUrl;

    // Image requests stop here: none of the page rules below apply to them.
    if (pathname === OPTIMIZED_IMAGE_PATH) return serveOptimizedImage(request);
    if (pathname === '/_next/image') {
        const image = resolveLegacyImage(pathname, searchParams);
        return image ? NextResponse.redirect(new URL(image, request.url), 301) : NextResponse.next();
    }

    const legacyRedirect = resolveLegacyRedirect(pathname, search);
    if (legacyRedirect) {
        return NextResponse.redirect(new URL(legacyRedirect, request.url), 301);
    }

    const token = request.cookies.get('auth_token')?.value;

    const isProtectedRoute = PROTECTED_ROUTES.some((route) => pathname.startsWith(route));
    const isPublicRoute = PUBLIC_ROUTES.some((route) => pathname.startsWith(route));

    if (isPublicRoute && token) {
        return NextResponse.redirect(new URL('/dashboard/manage-account', request.url));
    }

    if (isProtectedRoute) {
        if (!token) return redirectToLogin(request);

        try {
            const response = await fetchProfileWithToken(token);
            if (response.status === 401) return redirectToLogin(request);
        } catch {
            // The API could not be reached, which says nothing about the login:
            // keep the customer signed in. The API still checks the token on
            // every request, so no account data is shown without it.
        }
    }

    return syncAuthMarker(request, NextResponse.next(), token);
}

// Client components (checkout, navbar badges) read the non-httpOnly `has_auth`
// marker to decide guest vs logged-in. Sessions created before the marker
// existed only carry `auth_token`, which made checkout treat logged-in users
// as guests. Keep the two cookies in sync on every page request.
function syncAuthMarker(request: NextRequest, response: NextResponse, token: string | undefined): NextResponse {
    const hasMarker = request.cookies.has('has_auth');
    if (token && !hasMarker) {
        response.cookies.set('has_auth', '1', {
            httpOnly: false,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 60 * 60 * 24 * 7,
            path: '/',
        });
    } else if (!token && hasMarker) {
        response.cookies.delete('has_auth');
    }
    return response;
}

function redirectToLogin(request: NextRequest): NextResponse {
    const { pathname, search } = request.nextUrl;
    const loginUrl = new URL('/login', request.url);
    // The login form sends the customer back to this page.
    loginUrl.searchParams.set('redirect', `${pathname}${search}`);
    const response = NextResponse.redirect(loginUrl);
    response.cookies.delete('auth_token');
    response.cookies.delete('has_auth');
    return response;
}

export const config = {
    // Run on all page routes (needed for the has_auth sync above), skipping
    // API routes, Next internals and static files.
    matcher: [
        '/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|gif|svg|webp|avif|ico|txt|xml|js|css|map|woff2?)$).*)',
        // Only the old image links; every other image request skips the proxy.
        { source: '/_next/image', has: [{ type: 'query', key: 'q', value: '75' }] },
        // OPTIMIZED_IMAGE_PATH; Next needs it written out here.
        '/images/optimized.webp',
    ],
};