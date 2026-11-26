import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link, type AppHref } from '@/i18n/navigation';
import { cn, isExternalHref, type ExternalHref } from '@/lib/utils';

export type ButtonVariant = 'gold' | 'outline' | 'dark';
export type ButtonSize = 'sm' | 'md' | 'lg';
export type Surface = 'light' | 'dark';

type CommonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Fundo sobre o qual o botão aparece — ajusta o contraste da variante outline. */
  surface?: Surface;
  /** Exibe a seta à direita (padrão: true). */
  arrow?: boolean;
  /** Ícone à esquerda (opcional). Deve ser decorativo. */
  icon?: ReactNode;
  fullWidth?: boolean;
  className?: string;
  children: ReactNode;
};

type ButtonAsButton = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps> & { href?: undefined };

type ButtonAsLink = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof CommonProps | 'href'> & {
    /** Caminho interno tipado (passa pelo i18n) ou URL externa / mailto / tel / âncora. */
    href: AppHref | ExternalHref;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const base =
  'group inline-flex items-center justify-center gap-3 rounded-sm font-sans font-semibold uppercase tracking-[0.14em] whitespace-nowrap ' +
  'transition-[background-color,color,border-color,box-shadow] duration-200 ease-out-soft ' +
  'disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50';

const sizes: Record<ButtonSize, string> = {
  sm: 'min-h-10 px-4 text-[0.6875rem]',
  md: 'min-h-12 px-6 text-xs',
  lg: 'min-h-14 px-8 text-sm',
};

function variantClasses(variant: ButtonVariant, surface: Surface): string {
  switch (variant) {
    case 'gold':
      return 'bg-gold-500 text-navy-950 shadow-soft hover:bg-gold-400 hover:shadow-gold';
    case 'outline':
      return surface === 'dark'
        ? 'border border-gold-500 text-white hover:bg-gold-500 hover:text-navy-950'
        : 'border border-navy-900 text-navy-900 hover:border-gold-700 hover:bg-navy-900 hover:text-white';
    case 'dark':
      return surface === 'dark'
        ? 'border border-white/15 bg-navy-950 text-white hover:border-gold-500'
        : 'bg-navy-900 text-white hover:bg-navy-950';
  }
}

export function buttonClasses({
  variant = 'gold',
  size = 'md',
  surface = 'light',
  fullWidth = false,
  className,
}: Pick<CommonProps, 'variant' | 'size' | 'surface' | 'fullWidth' | 'className'>): string {
  return cn(base, sizes[size], variantClasses(variant, surface), fullWidth && 'w-full', className);
}

function Content({ icon, arrow, children }: Pick<CommonProps, 'icon' | 'arrow' | 'children'>) {
  return (
    <>
      {icon ? (
        <span aria-hidden="true" className="inline-flex shrink-0 [&>svg]:size-4">
          {icon}
        </span>
      ) : null}
      <span>{children}</span>
      {arrow ? (
        <ArrowRight
          aria-hidden="true"
          strokeWidth={1.75}
          className="size-4 shrink-0 transition-transform duration-200 ease-out-soft group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
        />
      ) : null}
    </>
  );
}

export function Button(props: ButtonProps) {
  const {
    variant,
    size,
    surface,
    arrow = true,
    icon,
    fullWidth,
    className,
    children,
    ...rest
  } = props;
  const classes = buttonClasses({ variant, size, surface, fullWidth, className });
  const content = (
    <Content icon={icon} arrow={arrow}>
      {children}
    </Content>
  );

  if ('href' in rest && rest.href !== undefined) {
    const { href, ...anchorProps } = rest;

    if (isExternalHref(href)) {
      const isHttp = href.startsWith('http');
      return (
        <a
          href={href}
          className={classes}
          {...(isHttp ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          {...anchorProps}
        >
          {content}
        </a>
      );
    }

    return (
      <Link href={href} className={classes} {...anchorProps}>
        {content}
      </Link>
    );
  }

  const { type = 'button', ...buttonProps } = rest as Omit<ButtonAsButton, keyof CommonProps>;
  return (
    <button type={type} className={classes} {...buttonProps}>
      {content}
    </button>
  );
}
