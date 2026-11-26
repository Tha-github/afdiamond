import { useTranslations } from 'next-intl';
import { ShieldCheck } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { securityPoints } from '@/content/services';

/** "Como garantimos segurança operacional" — processos de conformidade, sem promessas absolutas. */
export function Security() {
  const t = useTranslations('Home.security');
  const tc = useTranslations('Common');

  return (
    <section aria-labelledby="security-title" className="bg-offwhite py-section">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="flex flex-col gap-8 lg:col-span-5">
          <SectionTitle
            eyebrow={t('eyebrow')}
            id="security-title"
            title={t('title')}
            description={t('description')}
          />
          <p className="flex items-start gap-3 border-s-2 border-gold-500 ps-4 text-sm leading-relaxed font-medium text-navy-900">
            <ShieldCheck
              aria-hidden="true"
              strokeWidth={1.5}
              className="mt-0.5 size-5 shrink-0 text-gold-700"
            />
            {tc('compliance')}
          </p>
        </Reveal>

        <ol className="flex flex-col gap-4 lg:col-span-7">
          {securityPoints.map(({ key, icon: Icon }, index) => (
            <Reveal
              as="li"
              key={key}
              delay={index * 0.08}
              className="flex gap-5 rounded-card border border-sand bg-white p-6 md:p-8"
            >
              <span
                aria-hidden="true"
                className="inline-flex size-12 shrink-0 items-center justify-center rounded-xs border border-gold-500/50 text-gold-600"
              >
                <Icon strokeWidth={1.25} className="size-6" />
              </span>
              <div className="flex flex-col gap-2">
                <h3 className="font-serif text-xl font-medium text-navy-900">
                  {t(`items.${key}.title`)}
                </h3>
                <p className="leading-relaxed text-muted">{t(`items.${key}.body`)}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
