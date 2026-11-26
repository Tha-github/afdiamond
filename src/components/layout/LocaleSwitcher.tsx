'use client';

import { useLocale, useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { cn } from '@/lib/utils';

type LocaleSwitcherProps = { className?: string };

/** Alterna entre PT/EN mantendo a página atual (com o caminho traduzido). */
export function LocaleSwitcher({ className }: LocaleSwitcherProps) {
  const t = useTranslations('LocaleSwitcher');
  const current = useLocale();
  const pathname = usePathname();

  return (
    <div role="group" aria-label={t('label')} className={cn('flex items-center', className)}>
      {routing.locales.map((locale, index) => {
        const active = locale === current;
        return (
          <span key={locale} className="flex items-center">
            {index > 0 ? <span aria-hidden="true" className="mx-1 h-4 w-px bg-sand" /> : null}
            <Link
              href={pathname}
              locale={locale}
              hrefLang={locale}
              lang={locale}
              aria-label={t(`name.${locale}`)}
              aria-current={active ? 'true' : undefined}
              className={cn(
                'inline-flex min-h-10 min-w-10 items-center justify-center px-1 text-xs font-semibold tracking-[0.14em] transition-colors',
                active ? 'text-navy-900' : 'text-muted hover:text-gold-700',
              )}
            >
              <span className={cn(active && 'border-b border-gold-500 pb-0.5')}>
                {t(`short.${locale}`)}
              </span>
            </Link>
          </span>
        );
      })}
    </div>
  );
}
