'use client';

import { useTranslations } from 'next-intl';
import { mainNav } from '@/content/navigation';
import { Link, usePathname } from '@/i18n/navigation';
import { cn } from '@/lib/utils';

type NavLinksProps = {
  orientation: 'horizontal' | 'vertical';
  className?: string;
};

/** Links da navegação principal com indicação da página atual (aria-current). */
export function NavLinks({ orientation, className }: NavLinksProps) {
  const t = useTranslations('Navigation');
  const pathname = usePathname();
  const horizontal = orientation === 'horizontal';

  return (
    <ul className={cn(horizontal ? 'flex items-center gap-8' : 'flex flex-col', className)}>
      {mainNav.map((item) => {
        const active = pathname === item.href;
        return (
          <li key={item.key}>
            <Link
              href={item.href}
              aria-current={active ? 'page' : undefined}
              className={cn(
                'relative inline-flex items-center transition-colors',
                horizontal
                  ? cn(
                      'min-h-10 text-sm font-medium',
                      'after:absolute after:inset-x-0 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-gold-500 after:transition-transform after:duration-300',
                      'hover:text-navy-900 hover:after:scale-x-100',
                      active ? 'text-navy-900 after:scale-x-100' : 'text-muted',
                    )
                  : cn(
                      'min-h-14 w-full border-b border-sand font-serif text-2xl',
                      active ? 'text-gold-700' : 'text-navy-900 hover:text-gold-700',
                    ),
              )}
            >
              {t(item.key)}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
