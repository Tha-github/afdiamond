import type { AppPathname } from '@/i18n/routing';

/** Chaves em messages: Navigation.<key> */
export type NavKey = 'home' | 'services' | 'petroleum' | 'commodities' | 'contact';
export type LegalKey = 'privacy' | 'terms';

export type NavItem<K extends string = NavKey> = { key: K; href: AppPathname };

export const mainNav: readonly NavItem[] = [
  { key: 'home', href: '/' },
  { key: 'services', href: '/atuacao' },
  { key: 'petroleum', href: '/petroleo' },
  { key: 'commodities', href: '/commodities' },
  { key: 'contact', href: '/contato' },
];

export const legalNav: readonly NavItem<LegalKey>[] = [
  { key: 'privacy', href: '/privacidade' },
  { key: 'terms', href: '/termos' },
];
