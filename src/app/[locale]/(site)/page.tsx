import type { Locale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { use } from 'react';
import { Hero } from '@/components/sections/home/Hero';
import { Security } from '@/components/sections/home/Security';
import { Services } from '@/components/sections/home/Services';
import { TrustStrip } from '@/components/sections/home/TrustStrip';

type PageProps = { params: Promise<{ locale: Locale }> };

/**
 * Home — primeira metade: Hero > Serviços > Confiança > Segurança operacional.
 * Próximas seções: Petróleo > Commodities alimentícias > Ouro > CTA final.
 */
export default function HomePage({ params }: PageProps) {
  const { locale } = use(params);
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      <Services />
      <TrustStrip />
      <Security />
    </>
  );
}
