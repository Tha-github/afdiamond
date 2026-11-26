import { useTranslations } from 'next-intl';
import { BadgeCheck } from 'lucide-react';
import { ProductCard } from '@/components/sections/products/ProductCard';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { getFoodProduct, POULTRY_CUTS } from '@/content/products';
import { BeefCutMap } from './BeefCutMap';

/** Carnes: bovina (com mapa de cortes), aves (lista de cortes) e bloco Halal (sem selos). */
export function MeatSection() {
  const t = useTranslations('Commodities.meat');

  return (
    <section id="meat" aria-labelledby="meat-title" className="scroll-mt-14 bg-white py-section">
      <Container className="flex flex-col gap-16 md:gap-20">
        <Reveal>
          <SectionTitle
            id="meat-title"
            eyebrow={t('eyebrow')}
            title={t('title')}
            description={t('description')}
          />
        </Reveal>

        {/* Bovina */}
        <div className="flex flex-col gap-8">
          <h3 className="font-serif text-heading font-medium text-navy-900">{t('beef.title')}</h3>
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <Reveal className="lg:col-span-4">
              <ProductCard product={getFoodProduct('beef')} headingLevel="h4" />
            </Reveal>
            <Reveal delay={0.08} className="flex flex-col gap-4 lg:col-span-8">
              <div>
                <h4 className="font-serif text-xl font-medium text-navy-900">
                  {t('cutMap.title')}
                </h4>
                <p className="mt-1 text-sm text-muted">{t('cutMap.description')}</p>
              </div>
              <BeefCutMap />
            </Reveal>
          </div>
        </div>

        {/* Aves */}
        <div className="flex flex-col gap-8">
          <h3 className="font-serif text-heading font-medium text-navy-900">
            {t('poultry.title')}
          </h3>
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <Reveal className="lg:col-span-4">
              <ProductCard product={getFoodProduct('poultry')} headingLevel="h4" />
            </Reveal>
            <Reveal
              delay={0.08}
              className="flex flex-col gap-5 rounded-card border border-sand bg-offwhite p-6 md:p-8 lg:col-span-8"
            >
              <div>
                <h4 className="font-serif text-xl font-medium text-navy-900">
                  {t('poultry.cutsTitle')}
                </h4>
                <p className="mt-1 text-sm text-muted">{t('poultry.cutsDescription')}</p>
              </div>
              <ul className="grid gap-x-6 sm:grid-cols-2">
                {POULTRY_CUTS.map((key) => (
                  <li
                    key={key}
                    className="flex items-baseline justify-between gap-4 border-b border-sand py-3 text-sm"
                  >
                    <span className="font-medium text-navy-900">
                      {t(`poultry.cuts.${key}.name`)}
                    </span>
                    <span className="text-end text-xs text-muted">
                      {t(`poultry.cuts.${key}.alt`)}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-muted">{t('poultry.presentation')}</p>
            </Reveal>
          </div>
        </div>

        {/* Halal — sem selos de terceiros */}
        <Reveal>
          <aside
            aria-labelledby="halal-title"
            className="grid gap-6 rounded-card bg-forest-900 p-6 text-white md:grid-cols-12 md:p-10"
          >
            <div className="flex items-start gap-4 md:col-span-5">
              <BadgeCheck
                aria-hidden="true"
                strokeWidth={1.25}
                className="size-10 shrink-0 text-gold-300"
              />
              <h3 id="halal-title" className="font-serif text-2xl leading-snug font-medium">
                {t('halal.title')}
              </h3>
            </div>
            <div className="flex flex-col gap-3 text-sm leading-relaxed text-white/85 md:col-span-7">
              <p className="text-base text-white">{t('halal.lead')}</p>
              <p>{t('halal.body')}</p>
              <p className="text-xs text-white/70">{t('halal.note')}</p>
            </div>
          </aside>
        </Reveal>
      </Container>
    </section>
  );
}
