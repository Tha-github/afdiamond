import { useEffect, useState } from 'react';

/**
 * Scrollspy simples: retorna o id da seção que está na faixa superior da viewport
 * (logo abaixo do header fixo). Usa IntersectionObserver; sem listeners de scroll.
 * `ids` deve ser uma referência estável (constante de módulo).
 */
export function useActiveSection<T extends string>(ids: readonly T[], fallback: T): T {
  const [active, setActive] = useState<T>(fallback);

  useEffect(() => {
    const headerH =
      parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 0;

    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const visible = new Set<string>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        // Primeira seção (na ordem do documento) presente na faixa de observação
        const current = ids.find((id) => visible.has(id));
        if (current) setActive(current);
      },
      // Faixa: do fim do header até 40% da altura da viewport
      { rootMargin: `-${headerH + 1}px 0px -60% 0px`, threshold: 0 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [ids]);

  return active;
}
