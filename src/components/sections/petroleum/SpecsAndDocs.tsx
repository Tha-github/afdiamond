import { useTranslations } from 'next-intl';
import { FileCheck2, Microscope } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { SectionTitle } from '@/components/ui/SectionTitle';

const STANDARDS = ['en590', 'astmD1655', 'defStan', 'astmD396'] as const;
const DOCUMENTS = ['coq', 'origin', 'bl', 'qq'] as const;

/**
 * "Especificações e documentação". Cita normas e inspetoras independentes como parte do
 * processo — sem afirmar que a empresa já possui laudos ou certificações.
 */
export function SpecsAndDocs() {
  const t = useTranslations('Petroleum.specs');

  return (
    <section aria-labelledby="specs-title" className="bg-offwhite py-section">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="flex flex-col gap-6 lg:col-span-6">
          <SectionTitle
            id="specs-title"
            eyebrow={t('eyebrow')}
            title={t('title')}
            description={t('standardsBody')}
          />
          <div className="flex gap-4 border-s-2 border-gold-500 ps-5">
            <Microscope
              aria-hidden="true"
              strokeWidth={1.25}
              className="mt-0.5 size-6 shrink-0 text-gold-700"
            />
            <div className="flex flex-col gap-2">
              <h3 className="font-serif text-lg font-medium text-navy-900">
                {t('inspection.title')}
              </h3>
              <p className="leading-relaxed text-muted">{t('inspection.body')}</p>
            </div>
          </div>
        </Reveal>

        <div className="flex flex-col gap-6 lg:col-span-6">
          <Reveal delay={0.08} className="rounded-card border border-sand bg-white p-6 md:p-8">
            <h3 className="font-serif text-xl font-medium text-navy-900">{t('standardsTitle')}</h3>
            <dl className="mt-5 divide-y divide-sand border-t border-sand">
              {STANDARDS.map((key) => (
                <div
                  key={key}
                  className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                >
                  <dt className="font-semibold whitespace-nowrap text-navy-900">
                    {t(`standards.${key}.code`)}
                  </dt>
                  <dd className="text-sm text-muted sm:text-end">{t(`standards.${key}.label`)}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.16} className="rounded-card border border-sand bg-white p-6 md:p-8">
            <h3 className="font-serif text-xl font-medium text-navy-900">{t('documents.title')}</h3>
            <ul className="mt-5 flex flex-col gap-3">
              {DOCUMENTS.map((key) => (
                <li key={key} className="flex items-start gap-3 text-sm text-navy-900">
                  <FileCheck2
                    aria-hidden="true"
                    strokeWidth={1.5}
                    className="mt-0.5 size-4 shrink-0 text-gold-700"
                  />
                  {t(`documents.items.${key}`)}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs leading-relaxed text-muted">{t('documents.note')}</p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
