import { useTranslations } from 'next-intl';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { trustPoints } from '@/content/services';

/** Faixa de confiança com 4 diferenciais. */
export function TrustStrip() {
  const t = useTranslations('Home.trust');

  return (
    <section aria-labelledby="trust-title" className="bg-navy-900 py-14 text-white md:py-16">
      <Container>
        <h2 id="trust-title" className="sr-only">
          {t('title')}
        </h2>
        <ul className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-white/10 rtl:lg:divide-x-reverse">
          {trustPoints.map(({ key, icon: Icon }, index) => (
            <Reveal
              as="li"
              key={key}
              delay={index * 0.06}
              className="flex items-start gap-4 lg:flex-col lg:px-8 lg:first:ps-0 lg:last:pe-0"
            >
              <Icon
                aria-hidden="true"
                strokeWidth={1.25}
                className="size-8 shrink-0 text-gold-500"
              />
              <div className="flex flex-col gap-1.5">
                <h3 className="font-serif text-lg font-medium text-white">
                  {t(`items.${key}.title`)}
                </h3>
                <p className="text-sm leading-relaxed text-muted-inverse">
                  {t(`items.${key}.body`)}
                </p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
