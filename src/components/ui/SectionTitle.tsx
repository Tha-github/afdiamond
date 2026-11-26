import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import type { Surface } from './Button';
import { Eyebrow } from './Eyebrow';

type HeadingLevel = 'h1' | 'h2' | 'h3';

type SectionTitleProps = {
  title: ReactNode;
  eyebrow?: ReactNode;
  description?: ReactNode;
  /** Nível semântico do título (padrão: h2). O tamanho visual segue `size`. */
  as?: HeadingLevel;
  size?: 'display' | 'heading';
  align?: 'start' | 'center';
  surface?: Surface;
  /** id do título — use com aria-labelledby na <section>. */
  id?: string;
  className?: string;
};

export function SectionTitle({
  title,
  eyebrow,
  description,
  as: Heading = 'h2',
  size = 'heading',
  align = 'start',
  surface = 'light',
  id,
  className,
}: SectionTitleProps) {
  const centered = align === 'center';

  return (
    <div
      className={cn(
        'flex max-w-3xl flex-col gap-5',
        centered && 'mx-auto items-center text-center',
        className,
      )}
    >
      {eyebrow ? (
        <Eyebrow surface={surface} line={!centered}>
          {eyebrow}
        </Eyebrow>
      ) : null}
      <Heading
        id={id}
        className={cn(
          'font-serif font-medium',
          size === 'display' ? 'text-display' : 'text-heading',
          surface === 'dark' ? 'text-white' : 'text-navy-900',
        )}
      >
        {title}
      </Heading>
      {description ? (
        <p
          className={cn(
            'max-w-prose text-base leading-relaxed text-pretty md:text-lg',
            surface === 'dark' ? 'text-muted-inverse' : 'text-muted',
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
