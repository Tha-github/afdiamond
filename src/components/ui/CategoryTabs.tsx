'use client';

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { cn } from '@/lib/utils';

export type CategoryTab = {
  /** Também é o id da âncora da seção (ex.: "sugar" → #sugar). */
  key: string;
  label: string;
  content: ReactNode;
};

type CategoryTabsProps = {
  tabs: readonly CategoryTab[];
  allLabel: string;
  /** Rótulo acessível da lista de abas. */
  label: string;
};

const ALL = 'all';

/**
 * Filtro por categoria no padrão WAI-ARIA Tabs (ativação automática):
 * - ←/→ movem entre abas, Home/End vão às extremidades; tabindex itinerante.
 * - Todas as seções são renderizadas no HTML (SEO e funcionamento sem JS);
 *   o filtro apenas oculta (`hidden`) as que não pertencem à aba ativa.
 * - Sincroniza com o hash: /commodities#gold abre a aba "gold"; trocar de aba atualiza o hash.
 */
export function CategoryTabs({ tabs, allLabel, label }: CategoryTabsProps) {
  const baseId = useId();
  const [active, setActive] = useState<string>(ALL);
  const tabRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const panelRef = useRef<HTMLDivElement>(null);

  const keys = [ALL, ...tabs.map((t) => t.key)];
  const tabId = (key: string) => `${baseId}-tab-${key}`;
  const panelId = `${baseId}-panel`;

  // Abre a aba indicada pelo hash (no carregamento e ao navegar por âncoras).
  useEffect(() => {
    function syncFromHash() {
      const hash = window.location.hash.slice(1);
      if (tabs.some((t) => t.key === hash)) setActive(hash);
    }
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, [tabs]);

  const select = useCallback((key: string, focus = false) => {
    setActive(key);
    if (focus) tabRefs.current.get(key)?.focus();

    const url = new URL(window.location.href);
    url.hash = key === ALL ? '' : key;
    window.history.replaceState(null, '', url);

    // Se o usuário está abaixo do início do conteúdo, volta ao topo do painel.
    const panel = panelRef.current;
    if (panel && panel.getBoundingClientRect().top < 0) {
      panel.scrollIntoView({ block: 'start' });
    }
  }, []);

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const index = keys.indexOf(active);
    const isRtl = document.documentElement.dir === 'rtl';
    const next = isRtl ? 'ArrowLeft' : 'ArrowRight';
    const prev = isRtl ? 'ArrowRight' : 'ArrowLeft';
    let target: string | undefined;

    if (event.key === next) target = keys[(index + 1) % keys.length];
    else if (event.key === prev) target = keys[(index - 1 + keys.length) % keys.length];
    else if (event.key === 'Home') target = keys[0];
    else if (event.key === 'End') target = keys[keys.length - 1];

    if (target) {
      event.preventDefault();
      select(target, true);
    }
  }

  const tabLabel = (key: string) =>
    key === ALL ? allLabel : (tabs.find((t) => t.key === key)?.label ?? key);

  return (
    <>
      <div className="sticky top-(--header-height) z-30 border-b border-sand bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
        <div className="mx-auto w-full max-w-site px-gutter">
          <div
            role="tablist"
            aria-label={label}
            className="-mx-gutter flex [scrollbar-width:none] gap-1 overflow-x-auto px-gutter [&::-webkit-scrollbar]:hidden"
          >
            {keys.map((key) => {
              const selected = key === active;
              return (
                <button
                  key={key}
                  ref={(el) => {
                    if (el) tabRefs.current.set(key, el);
                    else tabRefs.current.delete(key);
                  }}
                  id={tabId(key)}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={panelId}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => select(key)}
                  onKeyDown={handleKeyDown}
                  className={cn(
                    'relative min-h-14 shrink-0 px-4 text-sm font-medium whitespace-nowrap transition-colors',
                    'after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:transition-colors',
                    selected
                      ? 'text-navy-900 after:bg-gold-500'
                      : 'text-muted after:bg-transparent hover:text-navy-900',
                  )}
                >
                  {tabLabel(key)}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div
        ref={panelRef}
        id={panelId}
        role="tabpanel"
        aria-labelledby={tabId(active)}
        tabIndex={-1}
        className="scroll-mt-[calc(var(--header-height)+3.5rem)] focus:outline-none"
      >
        {tabs.map((tab) => (
          <div key={tab.key} hidden={active !== ALL && active !== tab.key}>
            {tab.content}
          </div>
        ))}
      </div>
    </>
  );
}
