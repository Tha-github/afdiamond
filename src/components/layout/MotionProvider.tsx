'use client';

import type { ReactNode } from 'react';
import { domAnimation, LazyMotion, MotionConfig } from 'framer-motion';

/**
 * - LazyMotion + `m.*`: carrega só as features de animação usadas (bundle menor).
 * - reducedMotion="user": com prefers-reduced-motion, transformações (deslocamento/escala)
 *   são desativadas; resta apenas o fade de opacidade.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
