'use client';

import { Printer } from 'lucide-react';
import { useTranslations } from 'next-intl';

export function PrintButton() {
  const t = useTranslations('Common');
  return (
    <button className="button button-secondary no-print" onClick={() => window.print()}>
      <Printer size={16} aria-hidden="true" /> {t('printResume')}
    </button>
  );
}
