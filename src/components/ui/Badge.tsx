import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export type BadgeVariant = 'gold' | 'outline' | 'navy' | 'forest' | 'graphite';

type BadgeProps = {
  children: ReactNode;
  variant?: BadgeVariant;
  icon?: ReactNode;
  className?: string;
};

const variants: Record<BadgeVariant, string> = {
  gold: 'border-gold-500/40 bg-gold-300/25 text-gold-700',
  outline: 'border-current bg-transparent text-current',
  navy: 'border-transparent bg-navy-900 text-white',
  forest: 'border-transparent bg-forest-900 text-white',
  graphite: 'border-transparent bg-graphite-900 text-gold-300',
};

export function Badge({ children, variant = 'gold', icon, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-pill border px-3 py-1 text-[0.6875rem] font-semibold tracking-[0.12em] uppercase',
        variants[variant],
        className,
      )}
    >
      {icon ? (
        <span aria-hidden="true" className="inline-flex [&>svg]:size-3.5">
          {icon}
        </span>
      ) : null}
      {children}
    </span>
  );
}
