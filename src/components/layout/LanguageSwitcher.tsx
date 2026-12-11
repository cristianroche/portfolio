'use client';

import { Globe } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';

export function LanguageSwitcher({ onLocaleChange }: { onLocaleChange?: () => void }) {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations('Navigation');

  function switchLocale(nextLocale: (typeof routing.locales)[number]) {
    if (nextLocale === locale) return;
    const suffix = typeof window === 'undefined' ? '' : `${window.location.search}${window.location.hash}`;
    onLocaleChange?.();
    router.replace(`${pathname}${suffix}`, { locale: nextLocale });
  }

  return (
    <div className="language-switcher" role="group" aria-label={t('language')}>
      <Globe size={15} aria-hidden="true" />
      {routing.locales.map((item) => (
        <button key={item} type="button" lang={item} aria-label={t('switchTo', { language: item.toUpperCase() })} aria-current={locale === item ? 'true' : undefined} onClick={() => switchLocale(item)}>
          {item.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
