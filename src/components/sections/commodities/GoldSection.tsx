import { useTranslations } from 'next-intl';
import { FileSearch, Fingerprint, Landmark, ScrollText } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { RFQ_PRODUCT_PARAM } from '@/content/products';

const REQUIREMENTS = [
  { key: 'origin', icon: Landmark },
  { key: 'kyc', icon: Fingerprint },
  { key: 'provenance', icon: ScrollText },
  { key: 'sanctions', icon: FileSearch },
] as const;

/**
 * Ouro e metais preciosos — texto sóbrio, sem imagens de barras (nada que sugira oferta disponível).
 * Destaca a due diligence reforçada exigida em toda operação.
 */
export function GoldSection() {
  const t = useTranslations('Commodities.gold');
  const tp = useTranslations('Products');

  return (
    <section
      id="gold"
      aria-labelledby="gold-title"
      className="scroll-mt-14 bg-graphite-900 py-section text-white"
    >
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="flex flex-col gap-8 lg:col-span-5">
          <SectionTitle
            id="gold-title"
            surface="dark"
            eyebrow={t('eyebrow')}
            title={t('title')}
            description={t('description')}
          />
          <p className="text-sm leading-relaxed text-white/75">{t('scope')}</p>
          <div>
            <Button
              href={{ pathname: '/contato', query: { [RFQ_PRODUCT_PARAM]: 'gold' } }}
              surface="dark"
              aria-label={tp('common.requestQuoteFor', { product: tp('items.gold.name') })}
            >
              {tp('common.requestQuote')}
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-7">
          <div className="rounded-card border border-gold-500/40 p-6 md:p-8">
            <p className="text-xs font-semibold tracking-eyebrow text-gold-300 uppercase">
              {t('dueDiligence.eyebrow')}
            </p>
            <h3 className="mt-3 font-serif text-2xl font-medium">{t('dueDiligence.title')}</h3>
            <p className="mt-3 text-sm leading-relaxed text-white/75">{t('dueDiligence.lead')}</p>

            <ul className="mt-6 divide-y divide-white/10 border-y border-white/10">
              {REQUIREMENTS.map(({ key, icon: Icon }) => (
                <li key={key} className="flex gap-4 py-4">
                  <Icon
                    aria-hidden="true"
                    strokeWidth={1.25}
                    className="mt-0.5 size-6 shrink-0 text-gold-300"
                  />
                  <div>
                    <p className="font-medium text-white">{t(`dueDiligence.items.${key}.title`)}</p>
                    <p className="mt-1 text-sm leading-relaxed text-white/70">
                      {t(`dueDiligence.items.${key}.body`)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <p className="mt-6 text-sm font-medium text-gold-300">{t('dueDiligence.warning')}</p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
