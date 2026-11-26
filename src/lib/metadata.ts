import type { Metadata } from 'next';
import type { Locale } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { getPathname } from '@/i18n/navigation';
import { OG_LOCALE, routing, type AppPathname } from '@/i18n/routing';

/** URLs canônica e alternativas (hreflang) de um caminho interno em todos os idiomas. */
export function localizedAlternates(locale: Locale, href: AppPathname): Metadata['alternates'] {
  const languages: Record<string, string> = Object.fromEntries(
    routing.locales.map((l) => [l, getPathname({ locale: l, href })]),
  );
  languages['x-default'] = getPathname({ locale: routing.defaultLocale, href });

  return { canonical: getPathname({ locale, href }), languages };
}

export type PageKey = 'services' | 'petroleum' | 'commodities' | 'contact' | 'privacy' | 'terms';

/**
 * Metadados de uma página interna a partir de messages: Pages.<key>.meta*.
 * Inclui Open Graph próprio (o do layout seria herdado com o título da home).
 */
export async function pageMetadata(
  locale: Locale,
  page: PageKey,
  href: AppPathname,
): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'Pages' });
  const tm = await getTranslations({ locale, namespace: 'Metadata' });
  const title = t(`${page}.metaTitle`);
  const description = t(`${page}.metaDescription`);
  const url = getPathname({ locale, href });

  return {
    title,
    description,
    alternates: localizedAlternates(locale, href),
    openGraph: {
      type: 'website',
      siteName: tm('siteName'),
      title,
      description,
      url,
      locale: OG_LOCALE[locale],
      alternateLocale: routing.locales.filter((l) => l !== locale).map((l) => OG_LOCALE[l]),
    },
    twitter: { card: 'summary', title, description },
  };
}
