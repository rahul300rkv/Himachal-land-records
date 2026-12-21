import createIntlMiddleware from 'next-intl/middleware';
import { NextResponse, type NextRequest } from 'next/server';
import { updateSession } from '@/lib/supabase/middleware';
import { routing } from '@/i18n/routing';

// Detects the visitor's language (NEXT_LOCALE cookie, then Accept-Language header)
// and redirects "/" -> "/hi" or "/en".
const handleI18nRouting = createIntlMiddleware(routing);

export default async function middleware(request: NextRequest) {
  // Keep the already-published legacy Jamabandi landing URL as a permanent
  // redirect to its locale-prefixed canonical URL. Preserve query parameters.
  const pathname = request.nextUrl.pathname;
  if (/^\/land-records\/himachal-jamabandi-checker-online\/?$/.test(pathname)) {
    const canonicalUrl = request.nextUrl.clone();
    canonicalUrl.pathname = '/en/land-records/himachal-jamabandi-checker-online';
    const redirectResponse = NextResponse.redirect(canonicalUrl, 308);
    const { response } = await updateSession(request, redirectResponse);
    return response;
  }

  const intlResponse = handleI18nRouting(request);
  const { response } = await updateSession(request, intlResponse);
  return response;
}

export const config = {
  // Run on all paths except API routes, Next.js internals and files with an extension.
  matcher: ['/((?!api|trpc|_next|_vercel|.*\\..*).*)'],
};
