import { createSocialImage } from '@/components/seo/SocialImage';

export const dynamic = 'force-static';

export function GET() {
  return createSocialImage();
}
