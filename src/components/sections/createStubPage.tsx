import type { Metadata } from 'next';
import type { Locale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { AppPathname } from '@/i18n/routing';
import { pageMetadata, type PageKey } from '@/lib/metadata';
import { PageIntro } from './PageIntro';

type PageProps = { params: Promise<{ locale: Locale }> };

/**
 * Gera página interna provisória (abertura + CTAs) com metadados e hreflang.
 * Substituir pelo conteúdo definitivo de cada página nos próximos prompts.
 */
export function createStubPage(
  page: PageKey,
  href: AppPathname,
  options?: { showQuote?: boolean },
) {
  async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { locale } = await params;
    return pageMetadata(locale, page, href);
  }

  async function Page({ params }: PageProps) {
    const { locale } = await params;
    setRequestLocale(locale);
    const t = await getTranslations({ locale, namespace: 'Pages' });

    return (
      <PageIntro
        eyebrow={t(`${page}.eyebrow`)}
        title={t(`${page}.title`)}
        description={t(`${page}.description`)}
        showQuote={options?.showQuote ?? true}
      />
    );
  }

  return { generateMetadata, Page };
}
