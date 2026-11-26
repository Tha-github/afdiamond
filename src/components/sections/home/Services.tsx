import { useTranslations } from 'next-intl';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { services } from '@/content/services';

/** "Soluções para negócios internacionais" — 3 colunas com divisores verticais. */
export function Services() {
  const t = useTranslations('Home.services');

  return (
    <section id="servicos" aria-labelledby="services-title" className="bg-white py-section">
      <Container>
        <Reveal>
          <SectionTitle
            eyebrow={t('eyebrow')}
            id="services-title"
            title={t('title')}
            description={t('description')}
          />
        </Reveal>

        <ul className="mt-14 grid divide-y divide-sand border-y border-sand md:mt-20 md:grid-cols-3 md:divide-x md:divide-y-0 md:border-y-0 rtl:md:divide-x-reverse">
          {services.map(({ key, icon: Icon }, index) => (
            <Reveal
              as="li"
              key={key}
              delay={index * 0.08}
              className="flex flex-col gap-5 py-10 md:px-8 md:py-2 md:first:ps-0 md:last:pe-0 lg:px-12"
            >
              <span
                aria-hidden="true"
                className="inline-flex size-14 items-center justify-center rounded-pill border border-gold-500/50 text-gold-600"
              >
                <Icon strokeWidth={1.25} className="size-7" />
              </span>
              <h3 className="font-serif text-2xl font-medium text-navy-900">
                {t(`items.${key}.title`)}
              </h3>
              <p className="leading-relaxed text-muted">{t(`items.${key}.body`)}</p>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
