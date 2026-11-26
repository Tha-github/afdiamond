import type { ElementType, HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

type ContainerProps = HTMLAttributes<HTMLElement> & {
  as?: ElementType;
  /** "site" (1280px, padrão) ou "prose" (672px, leitura). */
  size?: 'site' | 'prose';
};

export function Container({ as: Tag = 'div', size = 'site', className, ...props }: ContainerProps) {
  return (
    <Tag
      className={cn(
        'mx-auto w-full px-gutter',
        size === 'site' ? 'max-w-site' : 'max-w-prose',
        className,
      )}
      {...props}
    />
  );
}
