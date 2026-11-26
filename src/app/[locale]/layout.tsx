import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { AnalyticsClickTracker } from '@/components/layout/AnalyticsClickTracker';
import { MotionProvider } from '@/components/layout/MotionProvider';
import { company } from '@/content/company';
import { getDirection, OG_LOCALE, routing } from '@/i18n/routing';
import { fontSans, fontSerif } from '@/lib/fonts';
import { localizedAlternates } from '@/lib/metadata';
import { cn } from '@/lib/utils';
import '../globals.css';

type LayoutProps = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Pick<LayoutProps, 'params'>): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: 'Metadata' });
  const title = t('title');
  const description = t('description');

  return {
    metadataBase: new URL(company.siteUrl),
    applicationName: company.brandName,
    title: { default: title, template: `%s | ${t('siteName')}` },
    description,
    keywords: t('keywords'),
    authors: [{ name: company.legalName }],
    creator: company.legalName,
    alternates: localizedAlternates(locale, '/'),
    openGraph: {
      type: 'website',
      siteName: t('siteName'),
      title,
      description,
      locale: OG_LOCALE[locale],
      alternateLocale: routing.locales.filter((l) => l !== locale).map((l) => OG_LOCALE[l]),
      // TODO: substituir — imagem Open Graph 1200x630 (ver docs/image-todo.md)
    },
    twitter: { card: 'summary', title, description },
    robots: { index: true, follow: true },
    formatDetection: { telephone: false, email: false, address: false },
  };
}

export const viewport: Viewport = {
  themeColor: '#0B1F3A',
  width: 'device-width',
  initialScale: 1,
};

export default async function LocaleLayout({ children, params }: LayoutProps) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  setRequestLocale(locale);

  return (
    <html
      lang={locale}
      dir={getDirection(locale)}
      className={cn(fontSerif.variable, fontSans.variable)}
    >
      <head>
        {/* Sem JS, o Framer Motion não roda: garante que conteúdo com animação de entrada apareça. */}
        <noscript>
          <style>{`[style*="opacity:0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <NextIntlClientProvider>
          <MotionProvider>{children}</MotionProvider>
          <AnalyticsClickTracker />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
