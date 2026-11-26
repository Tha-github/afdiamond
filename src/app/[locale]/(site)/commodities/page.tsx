import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import type { Locale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { JsonLd } from '@/components/layout/JsonLd';
import { GoldSection } from '@/components/sections/commodities/GoldSection';
import { MeatSection } from '@/components/sections/commodities/MeatSection';
import { ProductGroupSection } from '@/components/sections/commodities/ProductGroupSection';
import { ComplianceNotice } from '@/components/sections/ComplianceNotice';
import { CtaBand } from '@/components/sections/CtaBand';
import { PageHero } from '@/components/sections/PageHero';
import { CategoryTabs, type CategoryTab } from '@/components/ui/CategoryTabs';
import {
  COMMODITY_GROUPS,
  foodProducts,
  foodProductsByGroup,
  type CommodityGroup,
} from '@/content/products';
import { absoluteUrl, breadcrumbJsonLd, serviceJsonLd } from '@/lib/jsonld';
import { pageMetadata } from '@/lib/metadata';

type PageProps = { params: Promise<{ locale: Locale }> };

/** Grupos que usam o layout padrão de cards (carnes e ouro têm seções próprias). */
type CardGroup = 'sugar' | 'grains' | 'coffee' | 'cotton';

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(locale, 'commodities', '/commodities');
}

export default async function CommoditiesPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: 'Commodities' });
  const tp = await getTranslations({ locale, namespace: 'Products' });
  const tn = await getTranslations({ locale, namespace: 'Navigation' });

  const groupSection = (group: CardGroup, tone: 'white' | 'offwhite') => (
    <ProductGroupSection
      id={group}
      eyebrow={t(`groups.${group}.eyebrow`)}
      title={t(`groups.${group}.title`)}
      description={t(`groups.${group}.description`)}
      products={foodProductsByGroup(group)}
      tone={tone}
    />
  );

  const sections: Record<CommodityGroup, ReactNode> = {
    sugar: groupSection('sugar', 'white'),
    grains: groupSection('grains', 'offwhite'),
    coffee: groupSection('coffee', 'white'),
    cotton: groupSection('cotton', 'offwhite'),
    meat: <MeatSection />,
    gold: <GoldSection />,
  };

  const tabs: CategoryTab[] = COMMODITY_GROUPS.map((group) => ({
    key: group,
    label: t(`tabs.${group}`),
    content: sections[group],
  }));

  const jsonLd = [
    serviceJsonLd({
      locale,
      href: '/commodities',
      name: t('jsonld.name'),
      serviceType: t('jsonld.serviceType'),
      description: t('hero.description'),
      catalogName: t('jsonld.catalogName'),
      items: [
        ...foodProducts.map(({ slug }) => ({
          name: tp(`items.${slug}.name`),
          description: tp(`items.${slug}.spec`),
        })),
        { name: tp('items.gold.name'), description: tp('items.gold.spec') },
      ],
    }),
    breadcrumbJsonLd([
      { name: tn('home'), url: absoluteUrl(locale, '/') },
      { name: t('breadcrumb'), url: absoluteUrl(locale, '/commodities') },
    ]),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />

      <PageHero
        breadcrumb={[{ label: tn('home'), href: '/' }, { label: t('breadcrumb') }]}
        eyebrow={t('hero.eyebrow')}
        title={t('hero.title')}
        description={t('hero.description')}
      />

      <CategoryTabs tabs={tabs} allLabel={t('tabs.all')} label={t('tabs.label')} />

      <ComplianceNotice />

      <CtaBand location="commodities" title={t('cta.title')} description={t('cta.description')} />
    </>
  );
}
