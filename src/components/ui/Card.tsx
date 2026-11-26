import type { ElementType, HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

export type CardVariant = 'light' | 'offwhite' | 'dark' | 'forest' | 'graphite';

type CardProps = HTMLAttributes<HTMLElement> & {
  as?: ElementType;
  variant?: CardVariant;
  /** Eleva levemente e destaca a borda em dourado no hover (para cards clicáveis). */
  interactive?: boolean;
};

const variants: Record<CardVariant, string> = {
  light: 'border-sand bg-white text-ink',
  offwhite: 'border-sand bg-offwhite text-ink',
  dark: 'border-white/12 bg-navy-900 text-white',
  forest: 'border-white/12 bg-forest-900 text-white',
  graphite: 'border-white/12 bg-graphite-900 text-white',
};

export function Card({
  as: Tag = 'div',
  variant = 'light',
  interactive = false,
  className,
  ...props
}: CardProps) {
  return (
    <Tag
      className={cn(
        'relative flex flex-col gap-4 rounded-card border p-6 md:p-8',
        variants[variant],
        interactive &&
          'shadow-soft transition-[border-color,box-shadow,transform] duration-300 ease-out-soft hover:-translate-y-0.5 hover:border-gold-500 hover:shadow-card',
        className,
      )}
      {...props}
    />
  );
}

type CardIconProps = { children: ReactNode; className?: string };

/** Ícone outline dourado no topo do card. */
export function CardIcon({ children, className }: CardIconProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-flex size-12 items-center justify-center rounded-xs border border-gold-500/50 text-gold-500 [&>svg]:size-6',
        className,
      )}
    >
      {children}
    </span>
  );
}

type CardTitleProps = { children: ReactNode; as?: 'h2' | 'h3' | 'h4'; className?: string };

export function CardTitle({ children, as: Heading = 'h3', className }: CardTitleProps) {
  return (
    <Heading className={cn('font-serif text-xl leading-snug font-medium md:text-2xl', className)}>
      {children}
    </Heading>
  );
}
