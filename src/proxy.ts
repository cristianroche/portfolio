import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

export default createMiddleware(routing);

export const config = {
  matcher: ['/insights/feed.xml', '/es/insights/feed.xml', '/((?!api|og|_next|_vercel|.*\\..*).*)'],
};
