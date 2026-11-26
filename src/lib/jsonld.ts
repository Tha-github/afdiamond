import type { Locale } from 'next-intl';
import { company } from '@/content/company';
import { getPathname } from '@/i18n/navigation';
import type { AppPathname } from '@/i18n/routing';

/** URL absoluta de um caminho interno no idioma informado. */
export function absoluteUrl(locale: Locale, href: AppPathname): string {
  return new URL(getPathname({ locale, href }), company.siteUrl).toString();
}

/** Organização (provedora dos serviços). Sem e-mail: só dados públicos. */
export function organizationJsonLd(locale: Locale) {
  const { branch, headquarters } = company.addresses;
  return {
    '@type': 'Organization',
    '@id': `${company.siteUrl}/#organization`,
    name: company.legalName,
    alternateName: company.brandName,
    url: absoluteUrl(locale, '/'),
    taxID: company.cnpj,
    telephone: company.whatsapp.e164,
    address: [
      {
        '@type': 'PostalAddress',
        addressLocality: headquarters.city,
        addressRegion: headquarters.stateCode,
        addressCountry: headquarters.countryCode,
      },
      {
        '@type': 'PostalAddress',
        streetAddress: [`${branch.street ?? ''}, ${branch.number ?? ''}`, branch.complement]
          .filter(Boolean)
          .join(' — '),
        addressLocality: branch.city,
        addressRegion: branch.stateCode,
        addressCountry: branch.countryCode,
      },
    ],
  };
}

export function breadcrumbJsonLd(items: readonly { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

type ServiceJsonLdInput = {
  locale: Locale;
  href: AppPathname;
  name: string;
  serviceType: string;
  description: string;
  catalogName: string;
  /** Itens do catálogo — sem preço (todas as condições são sob consulta). */
  items: readonly { name: string; description: string }[];
};

/** Service (schema.org) com catálogo de produtos representados, sem preços. */
export function serviceJsonLd(input: ServiceJsonLdInput) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: input.name,
    serviceType: input.serviceType,
    description: input.description,
    url: absoluteUrl(input.locale, input.href),
    inLanguage: input.locale,
    provider: organizationJsonLd(input.locale),
    areaServed: ['Middle East', 'Africa', 'Asia', 'Europe', 'Latin America'].map((name) => ({
      '@type': 'Place',
      name,
    })),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: input.catalogName,
      itemListElement: input.items.map((item) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Product', name: item.name, description: item.description },
      })),
    },
  };
}
