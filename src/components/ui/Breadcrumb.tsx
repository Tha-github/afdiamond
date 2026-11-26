import { useTranslations } from 'next-intl';
import { ChevronRight } from 'lucide-react';
import { Link, type AppHref } from '@/i18n/navigation';
import { cn } from '@/lib/utils';
import type { Surface } from './Button';

export type BreadcrumbItem = { label: string; href?: AppHref };

type BreadcrumbProps = {
  /** O último item é a página atual (sem link). */
  items: readonly BreadcrumbItem[];
  surface?: Surface;
  className?: string;
};

export function Breadcrumb({ items, surface = 'light', className }: BreadcrumbProps) {
  const t = useTranslations('Breadcrumb');
  const dark = surface === 'dark';

  return (
    <nav aria-label={t('label')} className={className}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium tracking-wide">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} className="flex items-center gap-2">
              {index > 0 ? (
                <ChevronRight
                  aria-hidden="true"
                  strokeWidth={1.5}
                  className={cn(
                    'size-3.5 rtl:rotate-180',
                    dark ? 'text-gold-500' : 'text-gold-700',
                  )}
                />
              ) : null}
              {isLast || !item.href ? (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className={dark ? 'text-white' : 'text-navy-900'}
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className={cn(
                    'inline-flex min-h-6 items-center underline-offset-4 transition-colors hover:underline',
                    dark ? 'text-muted-inverse hover:text-white' : 'text-muted hover:text-navy-900',
                  )}
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
