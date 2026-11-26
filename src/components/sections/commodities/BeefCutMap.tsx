'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/Button';
import {
  BEEF_CUTS,
  RFQ_CUT_PARAM,
  RFQ_PRODUCT_PARAM,
  type BeefCutGroup,
  type BeefCutKey,
} from '@/content/products';
import { cn } from '@/lib/utils';

/**
 * Regiões do mapa — desenho esquemático próprio (vista lateral, cabeça à esquerda).
 * viewBox 0 0 760 420. Pontos "x,y" separados por espaço.
 */
const REGIONS: Record<BeefCutKey, string> = {
  pescoco: '150,140 195,112 205,140 205,215 140,215',
  cupim: '195,112 215,98 260,104 255,140 205,140',
  acem: '205,140 255,140 260,104 345,104 345,185 205,185',
  paleta: '205,185 300,185 300,260 215,260 205,215',
  peito: '140,215 205,215 215,260 300,260 300,304 215,300 175,250',
  musculoDianteiro: '228,301 290,303 282,388 248,388',
  costela: '300,185 345,185 445,180 445,303 300,304',
  fraldinha: '445,235 520,225 560,300 445,303',
  contrafile: '345,104 520,104 520,165 445,180 345,185',
  fileMignon: '445,180 520,165 520,225 445,235',
  alcatra: '520,104 600,103 610,150 605,215 520,225 520,165',
  picanha: '600,103 660,98 700,112 706,150 610,150',
  patinho: '520,225 605,215 640,290 600,300 560,300',
  coxaoMole: '610,150 660,150 670,260 640,290 605,215',
  coxaoDuro: '660,150 706,150 712,190 690,205 665,200',
  lagarto: '665,200 690,205 712,190 700,270 670,260',
  musculoTraseiro: '640,290 670,260 700,270 688,310 680,388 652,388 648,320',
};

/** Centro aproximado de cada região, para o marcador do corte selecionado. */
function centroid(points: string): { x: number; y: number } {
  const pts = points.split(' ').map((p) => p.split(',').map(Number) as [number, number]);
  const x = pts.reduce((s, [px]) => s + px, 0) / pts.length;
  const y = pts.reduce((s, [, py]) => s + py, 0) / pts.length;
  return { x, y };
}

const GROUP_ORDER: readonly BeefCutGroup[] = ['forequarter', 'plate', 'hindquarter'];

/**
 * "Mapa de cortes" interativo. Acessibilidade:
 * - O SVG é decorativo para leitores de tela (aria-hidden) e responde a mouse/toque.
 * - A lista de botões ao lado é o controle principal (teclado/leitor de tela), com aria-pressed.
 * - O painel de detalhes anuncia a seleção (aria-live="polite").
 */
export function BeefCutMap() {
  const t = useTranslations('Commodities.meat.cutMap');
  const tc = useTranslations('Products.common');
  const [selected, setSelected] = useState<BeefCutKey>('picanha');
  const [hovered, setHovered] = useState<BeefCutKey | null>(null);

  const highlight = hovered ?? selected;
  const marker = centroid(REGIONS[selected]);

  return (
    <div className="flex flex-col gap-6">
      {/* Diagrama */}
      <div>
        <div className="rounded-card border border-sand bg-white p-4 sm:p-6">
          <svg
            viewBox="40 80 700 330"
            className="h-auto w-full"
            aria-hidden="true"
            onMouseLeave={() => setHovered(null)}
          >
            {/* Cabeça e cauda (não interativas) */}
            <g className="fill-offwhite stroke-sand" strokeWidth={2} strokeLinejoin="round">
              <polygon points="150,140 140,215 95,236 66,214 74,172 108,142" />
              <polygon points="118,140 100,116 140,132" />
              <path d="M700 112 C 724 150 728 200 722 236" fill="none" strokeWidth={3} />
              <path d="M722 236 l-8 22 l14 -6 l6 -18 z" />
            </g>

            {BEEF_CUTS.map(({ key }) => {
              const active = key === selected;
              const hot = key === highlight;
              return (
                <polygon
                  key={key}
                  points={REGIONS[key]}
                  onClick={() => setSelected(key)}
                  onMouseEnter={() => setHovered(key)}
                  className={cn(
                    'cursor-pointer stroke-white transition-[fill] duration-200',
                    active
                      ? 'fill-gold-500'
                      : hot
                        ? 'fill-gold-300'
                        : 'fill-forest-900/85 hover:fill-gold-300',
                  )}
                  strokeWidth={2.5}
                  strokeLinejoin="round"
                />
              );
            })}

            {/* Marcador do corte selecionado */}
            <circle
              cx={marker.x}
              cy={marker.y}
              r={6}
              className="pointer-events-none fill-navy-950 stroke-white"
              strokeWidth={2}
            />
          </svg>
          <p className="mt-3 text-center text-xs text-muted">{t('diagramNote')}</p>
        </div>
      </div>

      {/* Lista de cortes + detalhe */}
      <div className="grid gap-6 md:grid-cols-2">
        <div
          aria-live="polite"
          className="self-start rounded-card border border-gold-500/40 bg-forest-900 p-6 text-white"
        >
          <p className="text-xs font-semibold tracking-eyebrow text-gold-300 uppercase">
            {t(`groups.${BEEF_CUTS.find((c) => c.key === selected)?.group ?? 'hindquarter'}`)}
          </p>
          <p className="mt-2 font-serif text-2xl font-medium">{t(`cuts.${selected}.name`)}</p>
          <p className="mt-1 text-sm text-white/70">{t(`cuts.${selected}.alt`)}</p>
          <p className="mt-3 text-sm leading-relaxed text-white/85">
            {t(`cuts.${selected}.description`)}
          </p>
          <div className="mt-5">
            <Button
              href={{
                pathname: '/contato',
                query: { [RFQ_PRODUCT_PARAM]: 'beef', [RFQ_CUT_PARAM]: selected },
              }}
              size="sm"
              surface="dark"
              aria-label={tc('requestQuoteFor', { product: t(`cuts.${selected}.name`) })}
            >
              {tc('requestQuote')}
            </Button>
          </div>
        </div>

        <div className="flex flex-col gap-5">
          {GROUP_ORDER.map((group) => (
            <div key={group} role="group" aria-labelledby={`cut-group-${group}`}>
              <p
                id={`cut-group-${group}`}
                className="mb-2 text-xs font-semibold tracking-eyebrow text-gold-700 uppercase"
              >
                {t(`groups.${group}`)}
              </p>
              <ul className="flex flex-wrap gap-2">
                {BEEF_CUTS.filter((c) => c.group === group).map(({ key }) => {
                  const active = key === selected;
                  return (
                    <li key={key}>
                      <button
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelected(key)}
                        onMouseEnter={() => setHovered(key)}
                        onMouseLeave={() => setHovered(null)}
                        onFocus={() => setHovered(key)}
                        onBlur={() => setHovered(null)}
                        className={cn(
                          'min-h-10 rounded-pill border px-3.5 text-sm transition-colors',
                          active
                            ? 'border-gold-500 bg-gold-500 text-navy-950'
                            : 'border-sand bg-white text-navy-900 hover:border-gold-500',
                        )}
                      >
                        {t(`cuts.${key}.name`)}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
