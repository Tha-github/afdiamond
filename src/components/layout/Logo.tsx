import { useTranslations } from 'next-intl';
import { company } from '@/content/company';
import { Link } from '@/i18n/navigation';
import { cn } from '@/lib/utils';

type LogoProps = {
  className?: string;
  /** Tamanho da marca: "md" no header, "lg" no rodapé. */
  size?: 'md' | 'lg';
};

/** Logotipo em texto: marca em serifa azul-marinho + tagline dourada em caixa-alta. */
export function Logo({ className, size = 'md' }: LogoProps) {
  const t = useTranslations();

  return (
    <Link
      href="/"
      aria-label={t('Navigation.homeAria')}
      className={cn('inline-flex flex-col leading-none', className)}
    >
      <span
        className={cn(
          'font-serif font-semibold tracking-tight text-navy-900',
          size === 'lg' ? 'text-3xl' : 'text-2xl',
        )}
      >
        {company.brandName}
      </span>
      <span
        className={cn(
          'mt-1.5 font-sans font-semibold tracking-[0.18em] text-gold-700 uppercase',
          size === 'lg' ? 'text-[0.6875rem]' : 'text-[0.5625rem]',
        )}
      >
        {t('Company.tagline')}
      </span>
    </Link>
  );
}
