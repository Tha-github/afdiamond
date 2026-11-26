import type { LucideIcon } from 'lucide-react';
import {
  BadgeCheck,
  Briefcase,
  Coins,
  Compass,
  Droplets,
  FileSignature,
  Globe,
  Handshake,
  Link2,
  Scale,
  Ship,
  Target,
  Wheat,
} from 'lucide-react';
import type { AppHref } from '@/i18n/navigation';

/** Textos em messages: Home.services.items.<key> */
export type ServiceKey = 'consulting' | 'representation' | 'brokerage';
export const services: readonly { key: ServiceKey; icon: LucideIcon }[] = [
  { key: 'consulting', icon: Compass },
  { key: 'representation', icon: Briefcase },
  { key: 'brokerage', icon: Handshake },
];

/** Textos em messages: Home.trust.items.<key> */
export type TrustKey = 'markets' | 'relationships' | 'opportunities' | 'global';
export const trustPoints: readonly { key: TrustKey; icon: LucideIcon }[] = [
  { key: 'markets', icon: Ship },
  { key: 'relationships', icon: Link2 },
  { key: 'opportunities', icon: Target },
  { key: 'global', icon: Globe },
];

/** Textos em messages: Home.security.items.<key> */
export type SecurityKey = 'kyc' | 'contracts' | 'sanctions';
export const securityPoints: readonly { key: SecurityKey; icon: LucideIcon }[] = [
  { key: 'kyc', icon: BadgeCheck },
  { key: 'contracts', icon: FileSignature },
  { key: 'sanctions', icon: Scale },
];

/** Linhas de produto do selo do hero. Textos em messages: Home.hero.seal.items.<key> */
export type ProductLineKey = 'petroleum' | 'food' | 'gold';
export const productLines: readonly { key: ProductLineKey; icon: LucideIcon; href: AppHref }[] = [
  { key: 'petroleum', icon: Droplets, href: '/petroleo' },
  { key: 'food', icon: Wheat, href: '/commodities' },
  // Abre direto a aba "Ouro e metais" (CategoryTabs sincroniza com o hash).
  { key: 'gold', icon: Coins, href: { pathname: '/commodities', hash: 'gold' } },
];
