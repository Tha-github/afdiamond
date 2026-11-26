import type { Metadata } from 'next';
import type { Locale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { JsonLd } from '@/components/layout/JsonLd';
import { ComplianceNotice } from '@/components/sections/ComplianceNotice';
import { CtaBand } from '@/components/sections/CtaBand';
import { PageHero } from '@/components/sections/PageHero';
import { ProcessTimeline } from '@/components/sections/ProcessTimeline';
import { SpecsAndDocs } from '@/components/sections/petroleum/SpecsAndDocs';
import { CustomRequestCard } from '@/components/sections/products/CustomRequestCard';
import { ProductCard } from '@/components/sections/products/ProductCard';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { images } from '@/content/images';
import { petroleumProducts } from '@/content/products';
import { absoluteUrl, breadcrumbJsonLd, serviceJsonLd } from '@/lib/jsonld';
import { pageMetadata } from '@/lib/metadata';

type PageProps = { params: Promise<{ locale: Locale }> };

const PROCESS_STEPS = ['briefing', 'qualification', 'proposal', 'contract', 'logistics'] as const;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(locale, 'petroleum', '/petroleo');
}

export default async function PetroleumPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: 'Petroleum' });
  const tp = await getTranslations({ locale, namespace: 'Products' });
  const tn = await getTranslations({ locale, namespace: 'Navigation' });

  const jsonLd = [
    serviceJsonLd({
      locale,
      href: '/petroleo',
      name: t('jsonld.name'),
      serviceType: t('jsonld.serviceType'),
      description: t('hero.description'),
      catalogName: t('jsonld.catalogName'),
      items: petroleumProducts.map(({ slug }) => ({
        name: tp(`items.${slug}.name`),
        description: tp(`items.${slug}.spec`),
      })),
    }),
    breadcrumbJsonLd([
      { name: tn('home'), url: absoluteUrl(locale, '/') },
      { name: t('breadcrumb'), url: absoluteUrl(locale, '/petroleo') },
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
        image={images.hero}
      />

      {/* Grade de produtos */}
      <section id="produtos" aria-labelledby="products-title" className="bg-white py-section">
        <Container>
          <Reveal>
            <SectionTitle
              id="products-title"
              eyebrow={t('products.eyebrow')}
              title={t('products.title')}
              description={t('products.description')}
            />
          </Reveal>
          <ul className="mt-12 grid gap-6 md:mt-16 md:grid-cols-2 xl:grid-cols-3">
            {petroleumProducts.map((product, index) => (
              <Reveal as="li" key={product.slug} delay={(index % 3) * 0.08}>
                <ProductCard product={product} />
              </Reveal>
            ))}
            <Reveal as="li" delay={(petroleumProducts.length % 3) * 0.08}>
              <CustomRequestCard location="petroleum" />
            </Reveal>
          </ul>
        </Container>
      </section>

      <SpecsAndDocs />

      <ProcessTimeline
        id="process-title"
        eyebrow={t('process.eyebrow')}
        title={t('process.title')}
        description={t('process.description')}
        steps={PROCESS_STEPS.map((key) => ({
          key,
          title: t(`process.steps.${key}.title`),
          body: t(`process.steps.${key}.body`),
        }))}
      />

      <ComplianceNotice />

      <CtaBand location="petroleum" title={t('cta.title')} description={t('cta.description')} />
    </>
  );
}
