import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

/**
 * tailwind-merge precisa conhecer os tokens customizados do @theme (globals.css);
 * sem isso, `text-heading` é lido como cor e removido ao lado de `text-navy-900`.
 * Mantenha em sincronia com src/app/globals.css.
 */
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ['display', 'heading'],
      tracking: ['eyebrow'],
      spacing: ['gutter', 'section', 'stack'],
      container: ['site', 'prose'],
      radius: ['xs', 'sm', 'card', 'pill'],
      shadow: ['soft', 'card', 'elevated', 'gold'],
      ease: ['out-soft'],
      animate: ['fade-up'],
    },
  },
});

/** Combina classes condicionais e resolve conflitos do Tailwind. */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/** Hrefs que não passam pelo roteador i18n. */
export type ExternalHref = `http${string}` | `mailto:${string}` | `tel:${string}` | `#${string}`;

/** true para URLs absolutas, mailto:, tel: e âncoras. */
export function isExternalHref(href: unknown): href is ExternalHref {
  return typeof href === 'string' && /^(https?:|mailto:|tel:|#)/.test(href);
}
