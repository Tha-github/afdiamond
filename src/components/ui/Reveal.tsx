'use client';

import type { ReactNode } from 'react';
import { m } from 'framer-motion';

type RevealProps = {
  children: ReactNode;
  /** Atraso em segundos (use índice × 0.08 para escalonar itens). */
  delay?: number;
  /** Deslocamento vertical inicial em px. */
  y?: number;
  as?: 'div' | 'li';
  className?: string;
};

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Entrada sutil (fade + leve subida) quando o elemento entra na viewport.
 * Respeita prefers-reduced-motion via <MotionProvider reducedMotion="user">.
 * Não usar no conteúdo principal do hero (atrasaria o LCP).
 */
export function Reveal({ children, delay = 0, y = 16, as = 'div', className }: RevealProps) {
  const Component = as === 'li' ? m.li : m.div;

  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.6, ease: EASE, delay }}
    >
      {children}
    </Component>
  );
}
