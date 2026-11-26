import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['pt-BR', 'en'],
  defaultLocale: 'pt-BR',
  localePrefix: 'always',
  /**
   * Caminhos internos (nomes das pastas em /app, em PT) → caminhos públicos por idioma.
   * Ex.: /en/services é servido por app/[locale]/(site)/atuacao.
   */
  pathnames: {
    '/': '/',
    '/atuacao': { 'pt-BR': '/atuacao', en: '/services' },
    '/petroleo': { 'pt-BR': '/petroleo', en: '/petroleum' },
    '/commodities': '/commodities',
    '/contato': { 'pt-BR': '/contato', en: '/contact' },
    '/privacidade': { 'pt-BR': '/privacidade', en: '/privacy-policy' },
    '/termos': { 'pt-BR': '/termos', en: '/terms' },
    '/design-system': '/design-system',
  },
});

export type Locale = (typeof routing.locales)[number];
export type AppPathname = keyof typeof routing.pathnames;

/** Locales escritos da direita para a esquerda (preparado para AR no futuro). */
const RTL_LOCALES: readonly string[] = ['ar'];

export function getDirection(locale: string): 'ltr' | 'rtl' {
  return RTL_LOCALES.includes(locale) ? 'rtl' : 'ltr';
}

/** Locale no formato Open Graph (pt_BR, en_US). */
export const OG_LOCALE: Record<Locale, string> = {
  'pt-BR': 'pt_BR',
  en: 'en_US',
};
