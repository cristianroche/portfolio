import createMiddleware from 'next-intl/middleware';
import { NextRequest } from 'next/server';
import { routing } from './i18n/routing';

const handleI18n = createMiddleware(routing);

export default function proxy(request: NextRequest) {
  const localeCookie = request.cookies.get(routing.localeCookie.name)?.value;
  const hasExplicitPreference = routing.locales.includes(localeCookie as (typeof routing.locales)[number]);

  if (hasExplicitPreference) return handleI18n(request);

  // New visitors start in English regardless of their browser's Accept-Language.
  // next-intl still reads and persists the cookie after they choose a language.
  const headers = new Headers(request.headers);
  headers.set('accept-language', routing.defaultLocale);
  return handleI18n(new NextRequest(request, { headers }));
}

export const config = {
  matcher: ['/insights/feed.xml', '/es/insights/feed.xml', '/((?!api|og|_next|_vercel|.*\\..*).*)'],
};
