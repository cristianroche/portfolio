import { createSocialImage } from '@/components/seo/SocialImage';
import { routing } from '@/i18n/routing';

export function GET(request: Request) {
  const locale = new URL(request.url).searchParams.get('locale');
  return createSocialImage({ locale: routing.locales.includes(locale as 'en' | 'es') ? locale as 'en' | 'es' : 'en' });
}
