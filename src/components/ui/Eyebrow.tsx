import type { ElementType, ReactNode } from 'react';
import { cn } from '@/lib/utils';
import type { Surface } from './Button';

type EyebrowProps = {
  children: ReactNode;
  as?: ElementType;
  /** Fundo sobre o qual aparece — dourado claro em fundo escuro, dourado escuro (AA) em fundo claro. */
  surface?: Surface;
  /** Linha fina dourada antes do texto (padrão: true). */
  line?: boolean;
  className?: string;
};

export function Eyebrow({
  children,
  as: Tag = 'p',
  surface = 'light',
  line = true,
  className,
}: EyebrowProps) {
  return (
    <Tag
      className={cn(
        'inline-flex items-center gap-3 font-sans text-xs font-semibold tracking-eyebrow uppercase',
        surface === 'dark' ? 'text-gold-500' : 'text-gold-700',
        className,
      )}
    >
      {line ? (
        <span
          aria-hidden="true"
          className={cn('h-px w-8 shrink-0', surface === 'dark' ? 'bg-gold-500' : 'bg-gold-700')}
        />
      ) : null}
      {children}
    </Tag>
  );
}
